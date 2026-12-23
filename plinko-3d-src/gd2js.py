"""Small GDScript -> JavaScript compiler, just enough for this game's simulation files."""
import re, sys
TOK=re.compile(r'''(?P<ws>[ \t]+)|(?P<com>\#[^\n]*)|(?P<num>\d+\.\d*(?:e[+-]?\d+)?|\d+(?:e[+-]?\d+)?|\.\d+)|(?P<str>"(?:\\.|[^"\\])*")|(?P<id>[A-Za-z_]\w*)|(?P<op>:=|->|==|!=|<=|>=|\+=|-=|\*=|/=|%=|<<|>>|[-+*/%<>=()\[\]{},.:;^&|~@])|(?P<nl>\n)''')
def tokenize(src):
    out=[];depth=0;pos=0;ind=[0];bol=True;line=1
    while pos<len(src):
        if bol and depth==0:
            m=re.compile(r'\t*').match(src,pos);n=len(m.group());p2=m.end()
            r=re.compile(r'[ \t]*(#[^\n]*)?\n').match(src,p2)
            if r: pos=r.end();line+=1;continue
            if n>ind[-1]: ind.append(n);out.append(('INDENT','',line))
            while n<ind[-1]: ind.pop();out.append(('DEDENT','',line))
            pos=p2;bol=False
        m=TOK.match(src,pos)
        if not m: raise SyntaxError(f'line {line}: {src[pos:pos+30]!r}')
        k=m.lastgroup;v=m.group();pos=m.end()
        if k in('ws','com'):continue
        if k=='nl':
            line+=1
            if depth==0: out.append(('NL','',line-1));bol=True
            continue
        if v in'([{' and k=='op':depth+=1
        if v in')]}' and k=='op':depth-=1
        out.append((k,v,line))
    while len(ind)>1: ind.pop();out.append(('DEDENT','',line))
    out.append(('EOF','',line));return out
TM={'float':'n','int':'i','bool':'b','String':'s','Vector2':'v','Vector2i':'vi','Array':'a','PackedStringArray':'a','PackedVector2Array':'av','PackedFloat32Array':'a','PackedFloat64Array':'a','Dictionary':'d','Color':'c','void':'0'}
VEC_FIELDS={'point','tangent','position'}
GLOB={'cos':'Math.cos','sin':'Math.sin','atan2':'Math.atan2','exp':'Math.exp','sqrt':'Math.sqrt','absf':'Math.abs','maxf':'Math.max','minf':'Math.min','ceil':'Math.ceil'}
GLOBI={'floori':'Math.floor','maxi':'Math.max','mini':'Math.min','roundi':'$.round'}
RT={'clampf','clampi','lerpf','smoothstep','posmod','fposmod','fmod','round','angle_difference','is_finite'}
class C:
    def __init__(s,src,members,rets):
        s.t=tokenize(src);s.p=0;s.members=members;s.rets=rets;s.scopes=[];s.consts=set();s.ctypes={}
    def pk(s,o=0):return s.t[s.p+o]
    def nx(s):s.p+=1;return s.t[s.p-1]
    def at(s,*v):return s.pk()[1] in v and s.pk()[0] in('op','id')
    def eat(s,v):
        t=s.nx()
        if t[1]!=v: raise SyntaxError(f'line {t[2]}: expected {v} got {t}')
    def opt(s,v):
        if s.at(v): s.p+=1;return True
        return False
    # ---- expressions: return (js,type)
    def expr(s):
        a=s.or_()
        if s.at('if'):
            s.nx();c=s.or_();s.eat('else');b=s.expr()
            t=a[1] if a[1]==b[1] else ('n' if {a[1],b[1]}<={'n','i'} else (b[1] if a[1]=='?' else a[1]))
            return f'({s.truth(c)} ? {a[0]} : {b[0]})',t
        return a
    def truth(s,e): return e[0] if e[1] in('b','n','i') else f'$.t({e[0]})'
    def or_(s):
        a=s.and_()
        while s.at('or'): s.nx();b=s.and_();a=(f'({s.truth(a)} || {s.truth(b)})','b')
        return a
    def and_(s):
        a=s.not_()
        while s.at('and'): s.nx();b=s.not_();a=(f'({s.truth(a)} && {s.truth(b)})','b')
        return a
    def not_(s):
        if s.at('not'): s.nx();a=s.not_();return f'!{s.truth(a)}' if a[1]!='b' or a[0][0]=='(' else f'!({a[0]})','b'
        return s.in_()
    def in_(s):
        a=s.cmp()
        if s.at('in') : s.nx();b=s.cmp();return f'$.has({b[0]}, {a[0]})','b'
        if s.at('not') and s.pk(1)[1]=='in': s.nx();s.nx();b=s.cmp();return f'!$.has({b[0]}, {a[0]})','b'
        if s.at('is'): s.nx();n=s.nx()[1];return f'({a[0]} instanceof $.{n})','b'
        return a
    def cmp(s):
        a=s.bit()
        while s.at('<','>','<=','>=','==','!='):
            o=s.nx()[1];b=s.bit()
            if o in('==','!='):
                if 'v' in(a[1],b[1]): a=(f'({"!" if o=="!=" else ""}$.veq({a[0]}, {b[0]}))','b');continue
                o='==' if 'null' in(a[0],b[0]) and o=='==' else '!=' if 'null' in(a[0],b[0]) else o+'='
            a=(f'({a[0]} {o} {b[0]})','b')
        return a
    def bit(s):
        a=s.add()
        while s.at('^'): s.nx();b=s.add();a=(f'$.xor({a[0]}, {b[0]})','i')
        return a
    def add(s):
        a=s.mul()
        while s.at('+','-'):
            o=s.nx()[1];b=s.mul()
            if a[1] in('v','vi') or b[1] in('v','vi'): a=(f'{a[0]}.{"add" if o=="+" else "sub"}({b[0]})',a[1] if a[1] in('v','vi') else b[1])
            elif a[1]in('a','av') : a=(f'{a[0]}.concat({b[0]})',a[1])
            elif a[1]=='s': a=(f'({a[0]} + {b[0]})','s')
            else: a=(f'({a[0]} {o} {b[0]})','i' if a[1]==b[1]=='i' else 'n')
        return a
    def mul(s):
        a=s.un()
        while s.at('*','/','%'):
            o=s.nx()[1];b=s.un()
            if a[1]=='s' and o=='%': a=(f'$.fmt({a[0]}, {b[0]})','s')
            elif a[1]=='xf': a=(f'{a[0]}.xform({b[0]})','v')
            elif a[1]=='v': a=(f'{a[0]}.{"mul" if o=="*" else "div"}({b[0]})','v')
            elif b[1]=='v': a=(f'{b[0]}.mul({a[0]})','v')
            elif o=='/' and a[1]==b[1]=='i': a=(f'Math.trunc({a[0]} / {b[0]})','i')
            else: a=(f'({a[0]} {o} {b[0]})','i' if a[1]==b[1]=='i' else 'n')
        return a
    def un(s):
        if s.at('-'):
            s.nx();a=s.un()
            return (f'{a[0]}.neg()','v') if a[1]=='v' else (f'(-{a[0]})',a[1] if a[1]=='i' else 'n')
        return s.post()
    def args(s,end=')'):
        r=[]
        while not s.at(end):
            r.append(s.expr())
            if not s.opt(','):break
        s.eat(end);return r
    def look(s,n):
        for sc in reversed(s.scopes):
            if n in sc:return sc[n]
        return None
    def atom(s):
        k,v,ln=s.nx()
        if k=='num': return (v if not v.endswith('.') else v+'0'),('i' if re.fullmatch(r'\d+',v) else 'n')
        if k=='str': return v,'s'
        if v=='(': e=s.expr();s.eat(')');return f'({e[0]})' if e[0][0]!='(' else e[0],e[1]
        if v=='[': return '['+', '.join(a[0] for a in s.args(']'))+']','a'
        if v=='{':
            r=[]
            while not s.at('}'):
                kx=s.expr();s.eat(':');vx=s.expr();r.append(f'{kx[0] if kx[1]=="s" else "["+kx[0]+"]"}: {vx[0]}')
                if not s.opt(','):break
            s.eat('}');return '{'+', '.join(r)+'}','d'
        if v=='func':
            s.eat('(');ps=[]
            while not s.at(')'): ps.append(s.nx()[1]);s.opt(',')
            s.eat(')');s.eat(':');s.eat('return');s.scopes.append({p:'?' for p in ps});e=s.expr();s.scopes.pop()
            return f'(({", ".join(ps)}) => {e[0]})','f'
        if v in('true','false'):return v,'b'
        if v=='null':return 'null','?'
        if v=='self':return 'this','?'
        if v=='PI':return 'Math.PI','n'
        if v=='TAU':return '$.TAU','n'
        if v=='INF':return 'Infinity','n'
        if v=='preload':
            a=s.args() if s.opt('(') else [];m=re.search(r'(\w+)\.gd',a[0][0]).group(1);return '$.mods.'+m,'cls'
        if s.at('(') :
            loc=s.look(v)
            if v in s.members and loc is None:
                s.nx();a=s.args();return f'this.{v}({", ".join(x[0] for x in a)})',s.rets.get(v,'?')
            s.nx();a=s.args();j=', '.join(x[0] for x in a)
            if v=='Vector2': return (f'$.V({j})' if len(a)==2 else a[0][0]),'v'
            if v=='Vector2i':return f'$.VI({j})','vi'
            if v=='Transform2D':return f'$.XF({j})','xf'
            if v=='Color':return f'$.C({j})','c'
            if v=='Color8':return f'$.C8({j})','c'
            if v.startswith('Packed'):return '[]',TM[v]
            if v=='float':return f'Number({j})','n'
            if v=='int':return f'Math.trunc({j})','i'
            if v=='str':return f'String({j})','s'
            if v in GLOB:return f'{GLOB[v]}({j})','n'
            if v in GLOBI:return f'{GLOBI[v]}({j})','i'
            if v in RT:return f'$.{v}({j})','i' if v in('posmod','clampi') else ('b' if v=='is_finite' else 'n')
            if v=='range':return f'$.range({j})','a'
            raise SyntaxError(f'line {ln}: unknown function {v}')
        loc=s.look(v)
        if loc is not None:return ('$new' if v=='new' else v+'_' if v in('in','with','default') else v),loc
        if v in s.consts:return v,s.ctypes.get(v,'?')
        if v in s.members:return 'this.'+v,s.ctypes.get(v,'?')
        if v=='Vector2':
            s.eat('.');n=s.nx()[1]
            if n=='from_angle':s.eat('(');a=s.args();return f'$.V.from_angle({a[0][0]})','v'
            return f'$.V.{n}()','v'
        if v in('Geometry2D','Color','RandomNumberGenerator'):
            s.eat('.');n=s.nx()[1]
            if v=='Color' and not s.at('('):return f'$.C.{n}','c'
            s.eat('(');a=', '.join(x[0] for x in s.args())
            if v=='RandomNumberGenerator':return 'new $.RNG()','rng'
            return f'$.{v}.{n}({a})',{'get_closest_point_to_segment':'v','is_point_in_polygon':'b','from_hsv':'c','from_string':'c'}.get(n,'?')
        raise SyntaxError(f'line {ln}: unknown name {v}')
    def post(s):
        a=s.atom()
        while True:
            if s.opt('.'):
                n=s.nx()[1]
                if s.opt('('):
                    ar=s.args();j=', '.join(x[0] for x in ar);o,t=a
                    if n=='new': a=(f'new {o}()','?');continue
                    m={'get':f'$.get({o}, {j})','has':f'$.has({o}, {j})','size':f'$.size({o})','clear':f'$.clear({o})','is_empty':f'$.empty({o})','erase':f'delete {o}[{j}]','append':f'{o}.push({j})','append_array':f'{o}.push(...{j})','remove_at':f'{o}.splice({j}, 1)','resize':f'$.resize({o}, {j})','duplicate':f'$.dup({o})','find':f'{o}.indexOf({j})','sort_custom':f'$.sortc({o}, {j})','sort':f'{o}.sort((a, b) => a - b)','pop_back':f'{o}.pop()','merge':f'Object.assign({o}, {ar[0][0] if ar else ""})','has_method':'true','any':f'{o}.some({j})','all':f'{o}.every({j})'}
                    if n in m:
                        ty={'has':'b','size':'i','is_empty':'b','has_method':'b','any':'b','all':'b','duplicate':t}.get(n,'?')
                        if n=='get' and len(ar)>1: ty=ar[1][1] if ar[1][1]!='d' else 'd'
                        a=(m[n],ty);continue
                    ty={'dot':'n','cross':'n','length':'n','length_squared':'n','angle':'n','distance_to':'n','rotated':'v','normalized':'v','limit_length':'v','filter':'a','split':'a','repeat':'s','randf_range':'n','randf':'n','randi_range':'i','is_zero_approx':'b'}.get(n)
                    if ty is None and n in('lerp','clamp'):ty='v'
                    if ty is None:ty=s.rets.get(n,GR.get(n,'?'))
                    a=(f'{o}.{n}({j})',ty)
                else:
                    ty='v' if n in VEC_FIELDS else ('i' if n=='id' else ('n' if a[1] in('v',) else 'i' if a[1]=='vi' else GF.get(n,'?')))
                    a=(f'{a[0]}.{n}',ty)
            elif s.at('['):
                s.nx();i=s.expr();s.eat(']')
                a=(f'{a[0]}[{i[0]}]','v' if a[1]=='av' else '?')
            else:return a
    # ---- statements
    def type_(s):
        t=s.nx()[1]
        if s.opt('['): s.nx();s.eat(']')
        return TM.get(t,'?')
    def suite(s,I):
        s.eat(':');out=[]
        s.scopes.append({})
        if s.pk()[0]=='NL':
            s.nx();assert s.nx()[0]=='INDENT',s.pk()
            while s.pk()[0]!='DEDENT': out+=s.stmt(I+'\t')
            s.nx()
        else: out+=s.line(I+'\t')
        s.scopes.pop();return out
    def line(s,I):
        out=s.simple(I)
        while s.opt(';'):
            if s.pk()[0]=='NL':break
            out+=s.simple(I)
        assert s.nx()[0]=='NL',(s.pk(-1),s.pk());return out
    def simple(s,I):
        k,v,ln=s.pk()
        if v=='pass':s.nx();return []
        if v in('break','continue'):s.nx();return [I+v+';']
        if v=='return':
            s.nx()
            if s.pk()[0]=='NL' or s.at(';'):return [I+'return;']
            return [I+f'return {s.expr()[0]};']
        if v in('var','const'):
            s.nx();n=s.nx()[1];ty=None;e=None
            if s.opt(':='):e=s.expr();ty=e[1]
            else:
                if s.opt(':'):ty=s.type_()
                if s.opt('='):e=s.expr();ty=ty or e[1]
            s.scopes[-1][n]=ty or '?'
            js=e[0] if e else {'n':'0','i':'0','b':'false','a':'[]','d':'{}','v':'$.V(0, 0)'}.get(ty,'null')
            if ty=='i' and e and e[1]!='i':js=f'Math.trunc({js})'
            return [I+f'let {n} = {js};']
        a=s.expr()
        if s.at('=','+=','-=','*=','/='):
            o=s.nx()[1];b=s.expr()
            if o!='=' and (a[1]=='v' or b[1]=='v'):return [I+f'{a[0]} = {a[0]}.{ {"+=":"add","-=":"sub","*=":"mul","/=":"div"}[o]}({b[0]});']
            return [I+f'{a[0]} {o} {b[0]};']
        return [I+a[0]+';']
    def stmt(s,I):
        k,v,ln=s.pk()
        if v=='if' and k=='id':
            s.nx();c=s.expr();out=[I+f'if ({s.truth(c)}) {{']+s.suite(I)
            while s.at('elif'): s.nx();c=s.expr();out+=[I+f'}} else if ({s.truth(c)}) {{']+s.suite(I)
            if s.at('else'): s.nx();out+=[I+'} else {']+s.suite(I)
            return out+[I+'}']
        if v=='while': s.nx();c=s.expr();return [I+f'while ({s.truth(c)}) {{']+s.suite(I)+[I+'}']
        if v=='for':
            s.nx();n=s.nx()[1];ty='?'
            if s.opt(':'):ty=s.type_()
            s.eat('in')
            if s.at('range') :
                s.nx();s.eat('(');a=[x[0] for x in s.args()]
                lo,hi=('0',a[0]) if len(a)==1 else a[:2];st=a[2] if len(a)>2 else '1'
                neg=st.startswith('(-')
                h=f'for (let {n} = {lo}, {n}$e = {hi}; {n} {">" if neg else "<"} {n}$e; {n} += {st}) {{';ty='i'
            else:
                e=s.expr();h=f'for (const {n} of {e[0]}) {{'
                if e[1]=='av':ty='v'
                h=h.replace('const','let')
            s.scopes.append({n:ty});b=s.suite(I);s.scopes.pop();return [I+h]+b+[I+'}']
        if v=='match':
            s.nx();e=s.expr();s.eat(':');s.nx();s.nx();out=[];first=True
            while s.pk()[0]!='DEDENT':
                p=s.expr();out+=[I+('' if first else '} else ')+f'if ({e[0]} === {p[0]}) {{']+s.suite(I);first=False
            s.nx();return out+[I+'}']
        return s.line(I)
    def cls(s,name):
        fields=[];methods=[];cs=[]
        while s.pk()[0]!='EOF':
            k,v,ln=s.pk()
            if v in('extends','class_name'):
                while s.nx()[0]!='NL':pass
                continue
            if v in('var','const'):
                s.nx();n=s.nx()[1];ty=None;e=None
                if s.opt(':='):e=s.expr();ty=e[1]
                else:
                    if s.opt(':'):ty=s.type_()
                    if s.opt('='):e=s.expr();ty=ty or e[1]
                s.ctypes[n]=ty or '?';s.nx()
                js=e[0] if e else {'n':'0','i':'0','a':'[]','d':'{}'}.get(ty,'null')
                if v=='const':s.consts.add(n);cs.append((n,js))
                else:fields.append(f'\t\tthis.{n} = {js};')
                continue
            if v=='func':
                s.nx();n=s.nx()[1];s.eat('(');ps=[];sc={}
                while not s.at(')'):
                    pn=s.nx()[1];ty='?';d=''
                    if s.opt(':='):e=s.expr();d=' = '+e[0];ty=e[1]
                    else:
                        if s.opt(':'):ty=s.type_()
                        if s.opt('='):d=' = '+s.expr()[0]
                    sc[pn]=ty;ps.append(pn+d);s.opt(',')
                s.eat(')')
                if s.opt('->'):s.type_()
                s.scopes=[sc];b=s.suite('\t');s.scopes=[]
                if n=='_init':methods.append('\t_init() {\n'+'\n'.join(b)+'\n\t}');continue
                methods.append(f'\t{n}({", ".join(ps)}) {{\n'+'\n'.join(b)+'\n\t}');continue
            raise SyntaxError(f'line {ln}: {v}')
        out=f"// generated from {name}.gd by gd2js.py - edit the .gd file, not this one\nimport {{ $ }} from './rt.js';\n"
        out+=''.join(f'const {n} = {j};\n' for n,j in cs)
        out+=f'export class {name} {{\n\tconstructor() {{\n'+'\n'.join(fields)+'\n\t\tif (this._init) this._init();\n\t}\n'+'\n'.join(methods)+'\n}\n'
        out+=f'Object.assign({name}.prototype, {{ {", ".join(n for n,_ in cs)} }});\n$.mods.{name} = {name};\n'
        return out
def rets(src):
    r={}
    for m in re.finditer(r'^func (\w+)\(.*\)(?: -> ([\w]+))?.*:',src,re.M): r[m.group(1)]=TM.get(m.group(2),'?')
    return r
GR={};GF={}
d,out=sys.argv[1],sys.argv[2]
files={}
for n in('camera_follow','events','plinko_sim'):
    src=open(f'{d}/{n}.gd').read()
    if n=='events':
        a=src.index('var _sim_ref');b=src.index('var projectiles');src=src[:a]+'var sim = null\n'+src[b:]
        src=re.sub(r'var vertical_sentries: Array:\n\tget:\n\t\treturn verticalSentries\n','',src).replace('_sim_ref = weakref(simulation)','sim = simulation')
    files[n]=src;GR.update(rets(src))
    for m in re.finditer(r'^var (\w+): (\w+)',src,re.M):
        if m.group(2) in TM: GF[m.group(1)]=TM[m.group(2)]
for n,src in files.items():
    mem=set(re.findall(r'^(?:var|const|func) (\w+)',src,re.M))
    open(f'{out}/{n}.js','w').write(C(src,mem,rets(src)).cls(n));print(n,'ok')
