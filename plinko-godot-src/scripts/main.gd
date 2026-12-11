extends Control


const SimScript = preload("res://scripts/plinko_sim.gd")
const BoardScript = preload("res://scripts/board.gd")
const KOREAN_FONT = preload("res://assets/BelcatKorean.otf")
const INK = Color("0b1224")
const PANEL = Color("142238")
const LINE = Color("405b78")
const TEXT = Color("edf5ff")
const MUTED = Color("a3b6d5")
const TEAL = Color("67e6ee")
const GOLD = Color("ffda91")
const VIOLET = Color("b4b6fb")
const LOBBY_CYAN = Color("19e1f2")
const LOBBY_NAVY = Color("09192c")
const PARTICIPANT_ICON = preload("res://assets/ui/participants.svg")
const CROWN_ICON = preload("res://assets/ui/crown.svg")
const PLAY_ICON = preload("res://assets/ui/play.svg")
const WIND_ICON = preload("res://assets/ui/wind.svg")
const BACK_ICON = preload("res://assets/ui/back.svg")
const SKILL_KEYS = ["magnet", "ice", "grow"]
const SKILL_NAMES = ["자석", "얼리기", "커져라"]
const SKILL_DESCS = {
	"magnet": "가까운 상대를 3초간 끌어당겨요",
	"ice": "가까운 상대를 2초간 멈춰요",
	"grow": "가까운 상대의 크기를 한 단계 키워요"
}
const OBSTACLE_KEYS = ["ufo", "windmill", "bomb", "mushroom"]
const OBSTACLE_NAMES = ["UFO", "풍차", "폭탄", "버섯"]

var sim = SimScript.new()
var championship = preload("res://scripts/championship.gd").new()
var board: Control
var active_page:= "lobby"
var lobby_rng:= RandomNumberGenerator.new()
var lobby_assignments: Array[String] = []
var skill_names: Array = []
var lobby_card: Panel
var lobby_players_title: Label
var lobby_footer_hint: Label
var lobby_flag: TextureRect
var lobby_subtitle: Label
var lobby_signature: Label
var lobby_member_icon: TextureRect
var lobby_count_badge: Panel
var lobby_count_icon: TextureRect
var lobby_count_value: Label
var lobby_count_limit: Label
var lobby_rules_panel: Panel
var lobby_rule_icons: Array[TextureRect] = []
var lobby_rule_labels: Array[Label] = []
var lobby_players_icon: TextureRect
var lobby_footer_panel: Panel
var lobby_start_checkers: TextureRect
var lobby_textures: Dictionary = {}
var seed_value:= 161616
var pause_simulation_for_tests:= false
var buttons: Dictionary = {}
var tab_buttons: Dictionary = {}
var skill_buttons: Array = []
var skill_descriptions: Array = []
var skill_cards: Array = []
var skill_player_labels: Array = []
var rank_rows: Array = []
var sidebar_rows: Array = []
var title_label: Label
var brand_label: Label
var edition_label: Label
var header_title: Label
var header_stage: Label
var header_icons: Dictionary = {}
var header_captions: Dictionary = {}
var track_page: Control
var settings_page: Control
var ranking_page: Control
var sidebar: Panel
var hud_time_panel: Panel
var hud_time_caption: Label
var hud_wind_panel: Panel
var hud_wind_icon: TextureRect
var progress_markers: Array[ColorRect] = []
var race_status_panel: Panel
var race_stage_label: Label
var hud_time: Label
var hud_mode: Label
var hud_wind: Label
var hud_progress: ProgressBar
var quota_label: Label
var track_hint: Label
var announcement_label: Label
var announcement_panel: Panel
var primary_button: Button
var reset_button: Button
var count_label: Label
var count_hint: Label
var settings_title: Label
var settings_help: Label
var skill_scroll: ScrollContainer
var skill_list: VBoxContainer
var rank_scroll: ScrollContainer
var rank_list: VBoxContainer
var rank_title: Label
var rank_subtitle: Label
var rank_spotlight: Panel
var winner_title: Label
var winner_name: Label
var winner_time: Label
var ranking_retry: Button
var ranking_track: Button
var sidebar_text: Label
var sidebar_list: VBoxContainer
var sidebar_scroll: ScrollContainer
var last_mode:= ""
var last_rank_count:= -1
var last_player_count:= -1
var hud_accumulator:= 0.0
var performance_accumulator:= 0.0
var ui_style_cache: Dictionary = {}
var ui_ready:= false
var hit_height:= 48.0
var compact_layout:= false
var rotate_required:= false
var focus_track:= false
var rotate_panel: Panel
var rotate_title: Label
var rotate_help: Label
var rotate_reset: Button
var _web_viewport_window: JavaScriptObject
var _web_viewport_callback: JavaScriptObject


const SIMULATION_STEP:= 1.0 / 60.0
const MAX_CATCH_UP_STEPS:= 6
var simulation_accumulator:= 0.0
var simulation_steps:= 0
var simulation_cpu_ms:= 0.0
var hud_cpu_ms:= 0.0
var main_other_cpu_ms:= 0.0
var simulation_discarded_seconds:= 0.0
var render_timeline = preload("res://scripts/render_timeline.gd").new()

func _ready() -> void:
	name = "CoffeeRace"
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	_connect_web_viewport()
	_set_theme()
	seed_value = randi()
	sim.reset(8, seed_value)
	lobby_rng.randomize()
	_ensure_lobby_assignments()
	_build_header()
	_build_track()
	_build_settings()
	_build_ranking()
	_build_sidebar()
	_build_rotation_notice()

	for button in tab_buttons.values():
		move_child(button, -1)
	for label in [header_title, header_stage]:
		move_child(label, -1)
	ui_ready = true
	resized.connect(_layout)
	_rebuild_skills()
	_rebuild_rankings()
	_sync_ui()
	_layout()

func _connect_web_viewport() -> void:
	if not OS.has_feature("web"):
		return
	_web_viewport_window = JavaScriptBridge.get_interface("window")
	if _web_viewport_window != null and _web_viewport_window.plinkoSetViewportCallback != null:
		_web_viewport_callback = JavaScriptBridge.create_callback(_on_web_viewport_size)
		_web_viewport_window.plinkoSetViewportCallback(_web_viewport_callback)
	else:
		_web_viewport_window = null

func _on_web_viewport_size(args: Array) -> void:
	if args.size() != 2:
		return
	for value in args:
		if not (value is int or value is float) or not is_finite(float(value)) or float(value) < 1.0:
			return
	_apply_web_logical_size(Vector2i(int(args[0]), int(args[1])))

func _apply_web_logical_size(logical_size: Vector2i) -> void:
	if logical_size.x < 1 or logical_size.y < 1:
		return


	var window:= get_window()
	window.content_scale_aspect = Window.CONTENT_SCALE_ASPECT_IGNORE
	window.content_scale_stretch = Window.CONTENT_SCALE_STRETCH_FRACTIONAL
	window.content_scale_factor = 1.0
	window.content_scale_size = logical_size
	window.content_scale_mode = Window.CONTENT_SCALE_MODE_CANVAS_ITEMS


func _exit_tree() -> void:
	if _web_viewport_window != null:
		_web_viewport_window.plinkoSetViewportCallback(null)
		_web_viewport_callback = null
		_web_viewport_window = null

func _set_theme() -> void:
	var ui_theme:= Theme.new()
	ui_theme.default_font = KOREAN_FONT
	ui_theme.default_font_size = 18
	ui_theme.set_color("font_color", "Label", TEXT)
	ui_theme.set_color("font_color", "Button", TEXT)
	ui_theme.set_color("font_hover_color", "Button", Color.WHITE)
	ui_theme.set_color("font_pressed_color", "Button", INK)
	ui_theme.set_color("font_disabled_color", "Button", Color("71809b"))
	ui_theme.set_stylebox("normal", "Button", _box(Color("182640"), LINE, 13))
	ui_theme.set_stylebox("hover", "Button", _box(Color("27385a"), TEAL, 13))
	ui_theme.set_stylebox("pressed", "Button", _box(TEAL, TEAL, 13))
	ui_theme.set_stylebox("disabled", "Button", _box(Color("101a2d"), Color("26334a"), 13))
	ui_theme.set_stylebox("focus", "Button", _box(Color(0, 0, 0, 0), GOLD, 13, 2))
	ui_theme.set_stylebox("panel", "Panel", _box(PANEL, LINE, 20))
	ui_theme.set_stylebox("scroll", "VScrollBar", _box(Color("111b2f"), Color.TRANSPARENT, 4))
	ui_theme.set_stylebox("grabber", "VScrollBar", _box(Color("496482"), Color.TRANSPARENT, 4))
	ui_theme.set_stylebox("grabber_highlight", "VScrollBar", _box(TEAL, Color.TRANSPARENT, 4))
	ui_theme.set_stylebox("grabber_pressed", "VScrollBar", _box(TEAL, Color.TRANSPARENT, 4))
	ui_theme.set_constant("separation", "VBoxContainer", 12)
	theme = ui_theme

func _box(fill: Color, border: Color, radius: int = 16, border_width: int = 1) -> StyleBoxFlat:

	var key:= Vector4i(fill.to_rgba32(), border.to_rgba32(), radius, border_width)
	if ui_style_cache.has(key):
		return ui_style_cache[key]
	var box:= StyleBoxFlat.new()
	box.bg_color = fill
	box.border_color = border
	box.set_border_width_all(border_width)
	box.set_corner_radius_all(radius)
	box.content_margin_left = 12
	box.content_margin_right = 12
	box.content_margin_top = 6
	box.content_margin_bottom = 6
	ui_style_cache[key] = box
	return box

func _label(parent: Node, text: String, font_size: int = 18, color: Color = TEXT) -> Label:
	var label:= Label.new()
	label.text = text
	label.add_theme_font_size_override("font_size", font_size)
	label.add_theme_color_override("font_color", color)
	label.mouse_filter = Control.MOUSE_FILTER_IGNORE
	parent.add_child(label)
	return label

func _button(parent: Node, key: String, text: String, callback: Callable, accent: bool = false) -> Button:
	var button:= Button.new()
	button.name = key
	button.text = text
	button.custom_minimum_size = Vector2(48, 48)
	button.add_theme_font_size_override("font_size", 18)
	button.mouse_default_cursor_shape = Control.CURSOR_POINTING_HAND
	button.focus_mode = Control.FOCUS_ALL
	if accent:
		button.add_theme_stylebox_override("normal", _box(TEAL, TEAL, 15))
		button.add_theme_stylebox_override("hover", _box(Color("8af4e3"), TEAL, 15))
		button.add_theme_color_override("font_color", INK)
		button.add_theme_color_override("font_hover_color", INK)
	parent.add_child(button)
	button.pressed.connect(callback)
	buttons[key] = button
	return button

func _skill_box(fill: Color, border: Color) -> StyleBoxFlat:


	var key:= Vector2i(fill.to_rgba32(), border.to_rgba32())
	if not ui_style_cache.has(key):
		var box: StyleBoxFlat = _box(fill, border, 11).duplicate()
		box.content_margin_left = 6
		box.content_margin_right = 6
		ui_style_cache[key] = box
	return ui_style_cache[key]

func _page() -> Control:
	var page:= Control.new()
	page.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(page)
	return page

func _hud_panel(parent: Node, panel_name: String, fill: Color = PANEL, border: Color = LINE, radius: int = 12) -> Panel:

	var panel:= Panel.new()
	panel.name = panel_name
	panel.mouse_filter = Control.MOUSE_FILTER_IGNORE
	panel.add_theme_stylebox_override("panel", _box(fill, border, radius))
	parent.add_child(panel)
	return panel

func _lobby_texture(kind: String) -> Texture2D:


	if lobby_textures.has(kind):
		return lobby_textures[kind]
	var shapes:= {
		"flag": "<path d=\"M5 30 10 3\" fill=\"none\" stroke=\"white\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M11 3C18 0 21 9 30 4L26 21C18 26 17 15 8 20Z\" fill=\"#c7e7f2\"/><path d=\"m11 3 5 1-1 5-5-1Zm9 3 5 1-1 5-5-1Zm5 7 4-2-1 5-4 2Zm-11 1 5 2-1 5-5-2Z\" fill=\"#10283e\"/><path d=\"m16 4 5 2-1 5-5-2Zm-6 4 5 1-1 5-5-1Zm9 3 5 1-1 5-5-1Z\" fill=\"white\"/>",
		"people": "<g fill=\"white\"><circle cx=\"16\" cy=\"8\" r=\"5\"/><circle cx=\"5\" cy=\"11\" r=\"3.5\" opacity=\".6\"/><circle cx=\"27\" cy=\"11\" r=\"3.5\" opacity=\".6\"/><path d=\"M8 27v-5a8 8 0 0 1 16 0v5q0 2-2 2H10q-2 0-2-2Z\"/><path d=\"M1 25v-4a5 5 0 0 1 7-5 11 11 0 0 0-2 9Zm30 0v-4a5 5 0 0 0-7-5 11 11 0 0 1 2 9Z\" opacity=\".6\"/></g>",
		"reroll": "<path d=\"M26 11a11 11 0 1 0 0 12\" fill=\"none\" stroke=\"white\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"m26 3 1 10-10-1\" fill=\"none\" stroke=\"white\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
		"cube": "<path d=\"m16 2 13 7v15l-13 7-13-7V9Zm0 13 13-6M16 15 3 9m13 6v19\" fill=\"none\" stroke=\"white\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
		"dice": "<path d=\"m16 2 13 7v15l-13 7-13-7V9Z\" fill=\"white\"/><path d=\"m3 9 13 7L29 9M16 16v15\" fill=\"none\" stroke=\"#193249\" stroke-width=\"1.4\"/><g fill=\"#193249\"><ellipse cx=\"16\" cy=\"8\" rx=\"2.6\" ry=\"1.7\"/><ellipse cx=\"8\" cy=\"17\" rx=\"1.5\" ry=\"2.2\"/><ellipse cx=\"11\" cy=\"24\" rx=\"1.5\" ry=\"2.2\"/><ellipse cx=\"22\" cy=\"19\" rx=\"1.5\" ry=\"2.2\"/><ellipse cx=\"25\" cy=\"14\" rx=\"1.5\" ry=\"2.2\"/><ellipse cx=\"20\" cy=\"26\" rx=\"1.5\" ry=\"2.2\"/></g>",
		"bolt": "<path d=\"M15 2 7 18h9l-3 13L27 12H17l6-10Z\" fill=\"white\"/>",
		"clock": "<circle cx=\"16\" cy=\"16\" r=\"13\" fill=\"none\" stroke=\"white\" stroke-width=\"2\"/><path d=\"M16 6v11h8\" fill=\"none\" stroke=\"white\" stroke-width=\"2\" stroke-linecap=\"round\"/>",
		"checkers": "<g fill=\"#08627a\"><path d=\"m8 0 12 0-3 8H5Zm9 8h12l-3 8H14ZM2 16h12l-3 8H0Zm9 8h12l-3 8H8Z\"/></g>"
	}
	var svg: String = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"32\" height=\"32\" viewBox=\"0 0 32 32\">" + str(shapes.get(kind, "")) + "</svg>"
	var image:= Image.new()
	if image.load_svg_from_string(svg, 3.0) != OK:
		return null
	var texture:= ImageTexture.create_from_image(image)
	lobby_textures[kind] = texture
	return texture

func _lobby_icon(parent: Node, kind: String, tint: Color = TEXT) -> TextureRect:
	var icon:= TextureRect.new()
	icon.name = kind.capitalize() + "Icon"
	icon.texture = _lobby_texture(kind)
	icon.modulate = tint
	icon.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	icon.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_CENTERED
	icon.mouse_filter = Control.MOUSE_FILTER_IGNORE
	parent.add_child(icon)
	return icon

func _build_header() -> void:
	brand_label = _label(self, "BELCAT · COFFEE RACE", 15, TEAL)
	title_label = _label(self, "", 23)
	edition_label = _label(self, "", 13, MUTED)
	lobby_flag = _lobby_icon(self, "flag")
	lobby_subtitle = _label(self, "함께 달리는 즐거움", 14, Color("afc9e9"))
	lobby_signature = _label(self, "Ready?  Let's Race!", 13, Color("648db5"))
	lobby_signature.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
	header_title = _label(self, "레이스 로비", 19)
	header_stage = _label(self, "", 12, MUTED)
	tab_buttons["track"] = _button(self, "tab_track", "", _show_page.bind("track"))
	tab_buttons["track"].icon = BACK_ICON
	tab_buttons["track"].tooltip_text = "레이스로 돌아가기"
	tab_buttons["settings"] = _button(self, "tab_settings", "", _reset_race)
	tab_buttons["settings"].icon = BACK_ICON
	tab_buttons["settings"].tooltip_text = "로비로 · 현재 레이스 초기화"
	tab_buttons["ranking"] = _button(self, "tab_ranking", "순위", _show_page.bind("ranking"))
	tab_buttons["ranking"].icon = CROWN_ICON
	for button in tab_buttons.values():
		button.expand_icon = true
		button.add_theme_constant_override("icon_max_width", 18)
		button.add_theme_constant_override("h_separation", 5)

func _sync_header_labels() -> void:
	header_title.text = "레이스 로비" if active_page == "lobby" else ("도착 순위" if active_page == "ranking" else "장애물 배치")
	header_stage.text = "%d명 · 랜덤 스킬" % sim.player_count if active_page == "lobby" else race_stage_label.text

func _build_track() -> void:
	track_page = _page()
	board = BoardScript.new()
	board.name = "RaceBoard"
	board.sim = sim
	board.render_timeline = render_timeline
	board.clip_contents = true
	track_page.add_child(board)
	board.board_tapped.connect(_tap_board)


	hud_time_panel = _hud_panel(track_page, "TimeCard")
	hud_time_caption = _label(track_page, "TIME", 11, MUTED)
	hud_time = _label(track_page, "0.0 s", 27, GOLD)
	hud_mode = _label(track_page, "● READY", 12, TEAL)
	hud_wind_panel = _hud_panel(track_page, "WindCard")
	hud_wind_icon = TextureRect.new()
	hud_wind_icon.texture = WIND_ICON
	hud_wind_icon.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	hud_wind_icon.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_CENTERED
	hud_wind_icon.mouse_filter = Control.MOUSE_FILTER_IGNORE
	track_page.add_child(hud_wind_icon)
	hud_wind = _label(track_page, "바람 · 고요", 14, TEXT)
	hud_wind.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
	hud_wind.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	hud_progress = ProgressBar.new()
	hud_progress.show_percentage = false
	hud_progress.mouse_filter = Control.MOUSE_FILTER_IGNORE
	var progress_back: StyleBoxFlat = _box(Color("22314e"), LINE, 3).duplicate()
	var progress_fill: StyleBoxFlat = _box(TEAL, Color.TRANSPARENT, 3).duplicate()
	for style in [progress_back, progress_fill]:
		style.content_margin_top = 0
		style.content_margin_bottom = 0
		style.content_margin_left = 0
		style.content_margin_right = 0
	hud_progress.add_theme_stylebox_override("background", progress_back)
	hud_progress.add_theme_stylebox_override("fill", progress_fill)
	track_page.add_child(hud_progress)
	for i in range(2):
		var marker:= ColorRect.new()
		marker.color = TEXT
		marker.mouse_filter = Control.MOUSE_FILTER_IGNORE
		track_page.add_child(marker)
		progress_markers.append(marker)
	race_status_panel = _hud_panel(track_page, "ArrivalCard")
	race_stage_label = _label(track_page, "01 · 낙하 구간", 12, MUTED)
	quota_label = _label(track_page, "장애물 8 / 8개 남음", 15, VIOLET)
	track_hint = _label(track_page, "트랙을 탭해 출발 위치를 바꿔요", 15, MUTED)
	track_hint.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
	for i in range(OBSTACLE_KEYS.size()):
		_button(track_page, "obstacle_" + OBSTACLE_KEYS[i], OBSTACLE_NAMES[i], _select_obstacle.bind(OBSTACLE_KEYS[i]))
	primary_button = _button(track_page, "start", "레이스 시작", _primary_action, true)
	primary_button.icon = PLAY_ICON
	primary_button.expand_icon = true
	primary_button.add_theme_constant_override("icon_max_width", 19)
	primary_button.add_theme_constant_override("h_separation", 10)
	reset_button = _button(track_page, "reset", "초기화", _reset_race)
	reset_button.expand_icon = true
	reset_button.add_theme_constant_override("icon_max_width", 18)
	reset_button.add_theme_constant_override("h_separation", 7)
	announcement_panel = _hud_panel(track_page, "SkillAnnouncement", Color("293452"), VIOLET, 17)
	announcement_label = _label(announcement_panel, "", 17, TEXT)
	announcement_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	announcement_label.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	announcement_label.text_overrun_behavior = TextServer.OVERRUN_TRIM_ELLIPSIS

func _build_settings() -> void:
	settings_page = _page()
	settings_page.name = "RaceLobby"
	lobby_card = _hud_panel(settings_page, "LobbySetup", Color("0d2337"), LOBBY_CYAN, 20)
	var card_style: StyleBoxFlat = _box(Color("0d2337"), LOBBY_CYAN, 20).duplicate()
	card_style.shadow_color = Color(0.02, 0.73, 0.89, 0.08)
	card_style.shadow_size = 14
	lobby_card.add_theme_stylebox_override("panel", card_style)
	lobby_member_icon = _lobby_icon(settings_page, "people", LOBBY_CYAN)
	settings_title = _label(settings_page, "오늘의 커피 멤버", 27)
	count_hint = _label(settings_page, "1–50명, 함께 달려요!", 14, Color("b1cbed"))
	lobby_count_badge = _hud_panel(settings_page, "MemberCountBadge", Color("11253e"), Color("355376"), 12)
	lobby_count_icon = _lobby_icon(lobby_count_badge, "people", Color("adc8ef"))
	lobby_count_value = _label(lobby_count_badge, "8", 23, LOBBY_CYAN)
	lobby_count_value.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	lobby_count_value.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	lobby_count_limit = _label(lobby_count_badge, "/ 50", 13, Color("b5cfed"))
	lobby_count_limit.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	_button(settings_page, "count_minus", "−", _change_count.bind(-1))
	_button(settings_page, "count_plus", "+", _change_count.bind(1))
	count_label = _label(settings_page, "8명", 36, LOBBY_CYAN)
	count_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	count_label.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	_button(settings_page, "count_min", "1명", _set_count.bind(1))
	_button(settings_page, "count_max", "50명", _set_count.bind(50))
	for key in ["count_minus", "count_plus", "count_min", "count_max"]:
		buttons[key].add_theme_stylebox_override("normal", _box(Color("192d48"), Color("467293"), 14))
	for key in ["count_min", "count_max"]:
		for state in ["normal", "hover", "pressed", "disabled"]:
			var quick_style: StyleBoxFlat = buttons[key].get_theme_stylebox(state).duplicate()
			quick_style.content_margin_left = 6
			quick_style.content_margin_right = 6
			buttons[key].add_theme_stylebox_override(state, quick_style)
	lobby_rules_panel = _hud_panel(settings_page, "LobbyRules", Color("172e44"), Color("294458"), 12)
	for item in [["dice", "랜덤 스킬"], ["bolt", "출발 시 확정"], ["clock", "6초 자동 발동"]]:
		lobby_rule_icons.append(_lobby_icon(lobby_rules_panel, item[0], Color("e4efff")))
		lobby_rule_labels.append(_label(lobby_rules_panel, item[1], 12, Color("c6d9f3")))

	settings_help = _label(settings_page, "랜덤 스킬 · 출발하면 확정 · 6초마다 자동 발동", 13, MUTED)
	settings_help.visible = false
	lobby_players_icon = _lobby_icon(settings_page, "people", Color("b5cdf0"))
	lobby_players_title = _label(settings_page, "참가자 · 랜덤 스킬", 17, TEXT)
	_button(settings_page, "reroll_all", "모두 다시 뽑기", _reroll_all)
	buttons["reroll_all"].tooltip_text = "참가자 모두의 스킬을 랜덤으로 다시 뽑아요."
	buttons["reroll_all"].icon = _lobby_texture("reroll")
	buttons["reroll_all"].expand_icon = true
	buttons["reroll_all"].add_theme_constant_override("icon_max_width", 18)
	buttons["reroll_all"].add_theme_constant_override("h_separation", 7)
	skill_scroll = ScrollContainer.new()
	skill_scroll.name = "SkillScroll"
	skill_scroll.horizontal_scroll_mode = ScrollContainer.SCROLL_MODE_DISABLED
	skill_scroll.follow_focus = true
	skill_scroll.mouse_filter = Control.MOUSE_FILTER_STOP
	settings_page.add_child(skill_scroll)
	skill_list = VBoxContainer.new()
	skill_list.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	skill_list.add_theme_constant_override("separation", 6)
	skill_scroll.add_child(skill_list)
	lobby_footer_hint = _label(settings_page, "같은 스킬이 다시 나올 수도 있어요", 13, MUTED)
	lobby_footer_hint.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	lobby_footer_panel = _hud_panel(settings_page, "FixedLobbyFooter", Color("09192c"), Color.TRANSPARENT, 0)
	_button(settings_page, "lobby_track", "장애물 배치", _show_page.bind("track"))
	_button(settings_page, "race_mode", "단판 →", _toggle_championship)
	buttons["race_mode"].tooltip_text = "단판 / 3경기 종합전 전환 · 매 경기 다른 코스와 랜덤 물리 특성 · 순위 점수 합계로 우승"
	buttons["lobby_track"].tooltip_text = "선택 사항 · 장애물을 놓지 않아도 바로 출발할 수 있어요"
	buttons["lobby_track"].icon = _lobby_texture("cube")
	buttons["lobby_track"].expand_icon = true
	buttons["lobby_track"].add_theme_constant_override("icon_max_width", 22)
	buttons["lobby_track"].add_theme_constant_override("h_separation", 10)
	buttons["lobby_track"].add_theme_stylebox_override("normal", _box(Color("172a43"), Color("466d93"), 15))
	_button(settings_page, "settings_done", "레이스 시작", _primary_action, true)
	buttons["settings_done"].icon = PLAY_ICON
	buttons["settings_done"].expand_icon = true
	buttons["settings_done"].add_theme_constant_override("icon_max_width", 22)
	buttons["settings_done"].add_theme_constant_override("h_separation", 12)
	buttons["settings_done"].add_theme_stylebox_override("normal", _box(LOBBY_CYAN, Color("81f4ff"), 15, 2))
	buttons["settings_done"].add_theme_stylebox_override("hover", _box(Color("62effa"), Color("b5faff"), 15, 2))
	lobby_start_checkers = _lobby_icon(buttons["settings_done"], "checkers", Color(1, 1, 1, 0.24))

func _build_ranking() -> void:
	ranking_page = _page()
	rank_title = _label(ranking_page, "커피 클럽 명예의 전당", 27)
	rank_subtitle = _label(ranking_page, "도착한 순서대로 기록해요", 16, MUTED)
	rank_spotlight = Panel.new()
	rank_spotlight.add_theme_stylebox_override("panel", _box(Color("282339"), Color("77603d"), 20))
	ranking_page.add_child(rank_spotlight)
	winner_title = _label(rank_spotlight, "FIRST ARRIVAL", 13, GOLD)
	winner_name = _label(rank_spotlight, "첫 도착을 기다리는 중", 26)
	winner_time = _label(rank_spotlight, "트랙 위의 작은 반전, 마지막까지!", 14, MUTED)
	winner_name.text_overrun_behavior = TextServer.OVERRUN_TRIM_ELLIPSIS
	winner_time.text_overrun_behavior = TextServer.OVERRUN_TRIM_ELLIPSIS
	rank_scroll = ScrollContainer.new()
	rank_scroll.name = "RankScroll"
	rank_scroll.horizontal_scroll_mode = ScrollContainer.SCROLL_MODE_DISABLED
	rank_scroll.follow_focus = true
	ranking_page.add_child(rank_scroll)
	rank_list = VBoxContainer.new()
	rank_list.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	rank_list.add_theme_constant_override("separation", 7)
	rank_scroll.add_child(rank_list)
	ranking_retry = _button(ranking_page, "retry", "한 번 더!  →", _retry_race, true)
	ranking_track = _button(ranking_page, "rank_track", "로비로", _reset_race)

func _build_sidebar() -> void:
	sidebar = Panel.new()
	sidebar.name = "DesktopSidebar"
	sidebar.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(sidebar)
	sidebar_text = _label(sidebar, "COFFEE CLUB\n작은 지렁이들의 큰 레이스", 19, TEAL)
	var desc:= _label(sidebar, "장애물을 놓고, 스킬을 고르고,\n마지막 도착까지 지켜봐요.\n\n자석 · 얼리기 · 커져라\n6초마다 자동으로 발동!", 15, MUTED)
	desc.position = Vector2(20, 82)
	desc.size = Vector2(270, 136)
	var mini_title:= _label(sidebar, "LIVE · 참가자 현황", 16, GOLD)
	mini_title.position = Vector2(20, 236)
	sidebar_scroll = ScrollContainer.new()
	sidebar_scroll.horizontal_scroll_mode = ScrollContainer.SCROLL_MODE_DISABLED
	sidebar.add_child(sidebar_scroll)
	sidebar_list = VBoxContainer.new()
	sidebar_list.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	sidebar_list.add_theme_constant_override("separation", 7)
	sidebar_scroll.add_child(sidebar_list)
	var tip:= _label(sidebar, "낙뢰와 회오리, 정찰병과 치료사,\n45초 미사일 · 60초 축소까지.\nㄴ자 통로의 벨켓 Q·R도 조심!", 14, MUTED)
	tip.name = "MechanicsTip"

func _build_rotation_notice() -> void:
	rotate_panel = Panel.new()
	rotate_panel.add_theme_stylebox_override("panel", _box(INK, Color.TRANSPARENT, 0))
	add_child(rotate_panel)
	rotate_title = _label(rotate_panel, "세로로 돌려주세요", 25, TEAL)
	rotate_title.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	rotate_help = _label(rotate_panel, "세로 화면에서 트랙과 버튼이 편하게 보여요.\n진행 중인 레이스는 잠시 쉬고 있어요.", 17, MUTED)
	rotate_help.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	rotate_reset = _button(rotate_panel, "rotate_reset", "레이스 초기화", _reset_race)

func _display_announcement(value: String) -> String:
	var clean:= ""
	for i in range(value.length()):
		var code:= value.unicode_at(i)
		if code >= 127744 or code == 65039 or code == 8205 or code in [9646, 9889, 10024, 10052]:
			continue
		clean += value[i]
	return clean.strip_edges()

func _participant_style(fill: Color, border: Color, radius: int, stripe: int = 1) -> StyleBoxFlat:


	var style:= StyleBoxFlat.new()
	style.bg_color = fill
	style.border_color = border
	style.set_border_width_all(1)
	style.border_width_left = stripe
	style.set_corner_radius_all(radius)
	return style

func _rebuild_skills() -> void:

	while skill_cards.size() > sim.player_count:
		var index:= skill_cards.size() - 1
		buttons.erase("skill_%d_random" % index)
		skill_buttons.pop_back()
		skill_names.pop_back()
		skill_descriptions.pop_back()
		skill_player_labels.pop_back()
		skill_cards.pop_back().free()
	for i in range(skill_cards.size(), sim.player_count):
		var card:= Panel.new()
		card.name = "Player%d" % (i + 1)
		card.mouse_filter = Control.MOUSE_FILTER_PASS
		card.custom_minimum_size = Vector2(0, 72)
		skill_list.add_child(card)
		skill_cards.append(card)
		var dot:= _hud_panel(card, "PlayerColor", Color.WHITE, Color.TRANSPARENT, 12)
		var badge:= _hud_panel(card, "PlayerBadge", Color.WHITE, Color.TRANSPARENT, 14)
		var player:= _label(card, "P%d" % (i + 1), 15, INK)
		player.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
		player.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
		skill_player_labels.append(player)
		var chosen:= _label(card, "", 18, TEXT)
		chosen.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
		skill_names.append(chosen)
		var reroll:= _button(card, "skill_%d_random" % i, "다시 뽑기", _reroll_skill.bind(i))
		reroll.icon = _lobby_texture("reroll")
		reroll.expand_icon = true
		reroll.add_theme_constant_override("icon_max_width", 17)
		reroll.add_theme_constant_override("h_separation", 5)
		reroll.add_theme_stylebox_override("normal", _skill_box(Color("1a2c45"), Color("456990")))
		reroll.add_theme_stylebox_override("hover", _skill_box(Color("2b4161"), Color("89b9de")))
		reroll.add_theme_stylebox_override("pressed", _skill_box(TEAL, TEAL))
		reroll.tooltip_text = "세 스킬 중 하나를 랜덤으로 뽑아요. 같은 스킬이 나올 수도 있어요."
		reroll.mouse_filter = Control.MOUSE_FILTER_PASS
		skill_buttons.append([reroll])
		var description:= _label(card, "", 12, Color("b9cde8"))
		description.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
		description.max_lines_visible = 2
		description.text_overrun_behavior = TextServer.OVERRUN_TRIM_ELLIPSIS
		description.clip_text = true
		skill_descriptions.append(description)
		card.set_meta("color_dot", dot)
		card.set_meta("color_badge", badge)
		card.resized.connect(_layout_player_card.bind(i))
	for i in range(skill_player_labels.size()):
		var color: Color = sim.player_color(i)
		var card: Panel = skill_cards[i]
		if card.get_meta("player_color", Color.TRANSPARENT) != color:
			card.set_meta("player_color", color)
			card.add_theme_stylebox_override("panel", _participant_style(Color("0e2033").lerp(color, 0.09), color.darkened(0.25), 14, 6))
			card.get_meta("color_dot").add_theme_stylebox_override("panel", _participant_style(color, color.lightened(0.12), 10))
			card.get_meta("color_badge").add_theme_stylebox_override("panel", _participant_style(color.lightened(0.1), color, 14))
		_layout_player_card(i)
	last_player_count = sim.player_count
	_sync_skill_buttons()
	if ui_ready:
		_layout()

func _layout_player_card(index: int) -> void:
	if index >= skill_cards.size():
		return
	var card: Control = skill_cards[index]
	var width:= card.size.x
	var narrow:= width < 310.0
	var roomy:= width >= 440.0
	var pad:= 12.0 if narrow else 14.0
	var dot: Control = card.get_meta("color_dot")
	var badge: Control = card.get_meta("color_badge")


	dot.visible = roomy
	_rect(dot, pad + 1, 18, 12, 12)
	var badge_x:= pad + (22.0 if roomy else 0.0)
	var badge_width:= 36.0 if narrow else 40.0
	_rect(badge, badge_x, 12, badge_width, 24)
	_rect(skill_player_labels[index], badge_x, 10, badge_width, 28)
	skill_player_labels[index].add_theme_font_size_override("font_size", 13 if narrow else 14)
	var random_width:= 90.0 if narrow else (102.0 if roomy else 94.0)
	var random_x:= width - pad - random_width
	var name_x:= badge_x + badge_width + 9.0
	skill_names[index].add_theme_font_size_override("font_size", 15 if narrow else (17 if roomy else 16))
	_rect(skill_names[index], name_x, 2, maxf(48, random_x - name_x - 7), hit_height)
	var reroll: Button = skill_buttons[index][0]
	reroll.add_theme_font_size_override("font_size", 12 if narrow else 13)
	_rect(reroll, random_x, 2, random_width, hit_height)
	var description: Label = skill_descriptions[index]
	description.add_theme_font_size_override("font_size", 12 if not roomy else 13)
	description.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	_rect(description, pad, hit_height + 3, width - pad * 2, card.custom_minimum_size.y - hit_height - 6)

func _ensure_lobby_assignments() -> void:
	while lobby_assignments.size() < sim.player_count:
		lobby_assignments.append(SKILL_KEYS[lobby_rng.randi_range(0, SKILL_KEYS.size() - 1)])
	for i in range(sim.player_count):
		sim.set_skill(i, lobby_assignments[i])

func _reroll_skill(index: int) -> void:
	if sim.state.mode != "PLACEMENT" or index < 0 or index >= sim.player_count:
		return

	_ensure_lobby_assignments()
	lobby_assignments[index] = SKILL_KEYS[lobby_rng.randi_range(0, SKILL_KEYS.size() - 1)]
	sim.set_skill(index, lobby_assignments[index])
	_sync_skill_buttons()

func _reroll_all() -> void:
	if sim.state.mode != "PLACEMENT":
		return
	_ensure_lobby_assignments()
	for i in range(sim.player_count):
		lobby_assignments[i] = SKILL_KEYS[lobby_rng.randi_range(0, SKILL_KEYS.size() - 1)]
		sim.set_skill(i, lobby_assignments[i])
	_sync_skill_buttons()

func _skill_at(index: int) -> String:
	return str(sim.skill_choices[index]) if index < sim.skill_choices.size() else "magnet"

func _sync_skill_buttons() -> void:
	var locked: bool = sim.state.mode != "PLACEMENT"
	for i in range(skill_buttons.size()):
		var chosen:= _skill_at(i)
		var b: Button = skill_buttons[i][0]
		b.disabled = locked
		var text: String = SKILL_NAMES[SKILL_KEYS.find(chosen)] if SKILL_KEYS.has(chosen) else chosen
		if skill_names[i].text != text:
			skill_names[i].text = text
		var description: String = SKILL_DESCS.get(chosen, "")
		if skill_descriptions[i].text != description:
			skill_descriptions[i].text = description

func _rebuild_rankings() -> void:


	var order: Array = sim.state.finishOrder
	if championship.enabled and not championship.history.is_empty():
		_rebuild_championship_rankings()
		last_rank_count = order.size()
		return
	var finished_names: Dictionary = {}
	var row_index:= 0
	for i in range(order.size()):
		var item: Dictionary = order[i]
		var player_name:= str(item.get("name", "P?"))
		finished_names[player_name] = true
		var color:= _as_color(item.get("color", TEAL))
		_sync_rank_row(row_index, i + 1, player_name, "%.2f s" % float(item.get("time", 0.0)), "%.1f s" % float(item.get("time", 0.0)), color)
		row_index += 1
	for i in range(sim.player_count):
		var player_name:= "P%d" % (i + 1)
		if finished_names.has(player_name):
			continue
		var status:= "대기 중" if sim.state.mode == "PLACEMENT" else "레이스 중"
		_sync_rank_row(row_index, 0, player_name, status, status, sim.player_color(i))
		row_index += 1
	while rank_rows.size() > row_index:
		rank_rows.pop_back().free()
		sidebar_rows.pop_back().free()
	if order.size() > 0:
		winner_title.text = "FIRST ARRIVAL · 1위"
		winner_name.text = str(order[0].get("name", "P?")) + "  가장 먼저 도착!"
		winner_time.text = "도착 기록  %.2f s" % float(order[0].get("time", 0.0))
	else:
		winner_title.text = "FIRST ARRIVAL"
		winner_name.text = "첫 도착을 기다리는 중"
		winner_time.text = "트랙 위의 작은 반전, 마지막까지!"
	last_rank_count = order.size()

func _rebuild_championship_rankings() -> void:
	var rows: Array = championship.standings()
	for index in range(rows.size()):
		var row: Dictionary = rows[index]
		var places:= "/".join(row.places.map(func (value): return str(value)))
		_sync_rank_row(index, index + 1, row.name, "%d점 · 순위 %s" % [row.points, places], "%d점" % row.points, sim.player_color(row.id))
	while rank_rows.size() > rows.size():
		rank_rows.pop_back().free()
		sidebar_rows.pop_back().free()
	if not rows.is_empty():
		winner_title.text = "CHAMPION · 종합 우승" if championship.is_complete() else "CHAMPIONSHIP · 현재 선두"
		winner_name.text = "%s · %d점" % [rows[0].name, rows[0].points]
		winner_time.text = "동점: 누적 도착 시간 → 참가 번호 순"

func _toggle_championship() -> void:
	_set_championship(not championship.enabled)

func _set_championship(enabled: bool) -> void:
	if sim.state.mode != "PLACEMENT": return
	championship.set_enabled(enabled)
	championship.begin(sim.player_count)
	sim.set_course(0)
	_sync_ui()

func _advance_championship_round() -> bool:
	if sim.state.mode != "FINISHED" or not championship.next_round(): return false
	simulation_accumulator = 0.0
	render_timeline.reset()
	seed_value += 1
	sim.reset(sim.player_count, seed_value)
	sim.set_course(championship.round_index)
	_ensure_lobby_assignments()
	sim.start_race()
	_show_page("track")
	return true

func _sync_rank_row(index: int, rank_number: int, player_name: String, result: String, compact_result: String, color: Color) -> void:
	if index == rank_rows.size():
		rank_rows.append(_rank_row(rank_list, rank_number, player_name, result, color, false))
		sidebar_rows.append(_rank_row(sidebar_list, rank_number, player_name, compact_result, color, true))
	else:
		_update_rank_row(rank_rows[index], rank_number, player_name, result, color)
		_update_rank_row(sidebar_rows[index], rank_number, player_name, compact_result, color)

func _rank_row(parent: Node, rank_number: int, player_name: String, result: String, color: Color, compact: bool) -> PanelContainer:
	var row:= PanelContainer.new()
	row.mouse_filter = Control.MOUSE_FILTER_PASS
	row.custom_minimum_size = Vector2(0, 50 if compact else 63)
	parent.add_child(row)
	var line:= HBoxContainer.new()
	line.add_theme_constant_override("separation", 10)
	row.add_child(line)
	var rank_label:= _label(line, "", 17 if compact else 21)
	rank_label.custom_minimum_size.x = 28 if compact else 38
	var player:= _label(line, "", 16 if compact else 20)
	player.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	var result_label:= _label(line, "", 14 if compact else 17)
	row.set_meta("rank_labels", [rank_label, player, result_label])
	_update_rank_row(row, rank_number, player_name, result, color)
	return row

func _update_rank_row(row: PanelContainer, rank_number: int, player_name: String, result: String, color: Color) -> void:
	var labels: Array = row.get_meta("rank_labels")
	var rank_label: Label = labels[0]
	var player: Label = labels[1]
	var result_label: Label = labels[2]
	var first:= rank_number == 1
	if not row.has_meta("rank_first") or row.get_meta("rank_first") != first:
		row.set_meta("rank_first", first)
		row.add_theme_stylebox_override("panel", _box(Color("1c263d") if first else Color("121d32"), Color("66533b") if first else Color("23334a"), 12))
		rank_label.add_theme_color_override("font_color", GOLD if first else MUTED)
	var recorded:= rank_number > 0
	if not row.has_meta("rank_recorded") or row.get_meta("rank_recorded") != recorded:
		row.set_meta("rank_recorded", recorded)
		result_label.add_theme_color_override("font_color", TEXT if recorded else MUTED)
	var rank_text:= "%02d" % rank_number if recorded else "··"
	if rank_label.text != rank_text:
		rank_label.text = rank_text
	var name_text:= "● " + player_name
	if player.text != name_text:
		player.text = name_text
	if player.get_theme_color("font_color") != color:
		player.add_theme_color_override("font_color", color)
	if result_label.text != result:
		result_label.text = result

func _as_color(value: Variant) -> Color:
	if value is Color:
		return value
	if value is String and Color.html_is_valid(value):
		return Color(value)
	return TEAL

func _show_page(page: String) -> void:
	active_page = "lobby" if page == "settings" else page
	_sync_ui()
	_layout()

func _set_count(value: int) -> void:
	if sim.state.mode != "PLACEMENT":
		return
	sim.set_player_count(clampi(value, 1, 50))
	_ensure_lobby_assignments()
	_rebuild_skills()
	_rebuild_rankings()
	_sync_ui()

func _change_count(delta: int) -> void:
	_set_count(sim.player_count + delta)

func _set_skill(index: int, skill: String) -> void:

	if sim.state.mode != "PLACEMENT" or index < 0 or index >= sim.player_count or not SKILL_KEYS.has(skill):
		return
	_ensure_lobby_assignments()
	lobby_assignments[index] = skill
	sim.set_skill(index, skill)
	_sync_skill_buttons()

func _select_obstacle(key: String) -> void:
	if sim.state.mode != "PLACEMENT" or sim.state.placed >= sim.player_count:
		return
	sim.state.selected = null if sim.state.selected == key else key
	_sync_ui()

func _tap_board(world_position: Vector2) -> void:
	sim.tap_world(world_position)
	_sync_ui()

func _primary_action() -> void:
	if sim.state.mode == "FINISHED":
		_retry_race()
	elif sim.state.mode == "PLACEMENT":
		sim.state.selected = null
		simulation_accumulator = 0.0
		render_timeline.reset()
		championship.begin(sim.player_count)
		sim.set_course(0)
		sim.start_race()
		_show_page("track")

func _reset_race() -> void:

	simulation_accumulator = 0.0
	render_timeline.reset()
	seed_value += 1
	sim.reset(sim.player_count, seed_value)
	sim.set_course(0)
	championship.begin(sim.player_count)
	_ensure_lobby_assignments()
	_rebuild_skills()
	_rebuild_rankings()
	_show_page("lobby")

func _retry_race() -> void:
	if _advance_championship_round(): return
	_reset_race()
	sim.start_race()
	_show_page("track")

func _process(delta: float) -> void:
	if not ui_ready:
		return
	if not pause_simulation_for_tests and not rotate_required:
		_advance_simulation(delta)
	else:
		simulation_accumulator = 0.0
		render_timeline.reset()
	var simulation_finished:= Time.get_ticks_usec()
	var telemetry_usec:= 0

	performance_accumulator += delta
	if performance_accumulator >= 0.5:
		performance_accumulator = 0.0
		var telemetry_started:= Time.get_ticks_usec()
		_publish_performance()
		telemetry_usec = Time.get_ticks_usec() - telemetry_started
	hud_accumulator += delta
	var hud_usec:= 0
	if sim.state.mode != last_mode or sim.state.finishOrder.size() != last_rank_count or hud_accumulator >= 0.1:
		hud_accumulator = 0.0
		var hud_started:= Time.get_ticks_usec()
		_sync_ui()
		hud_usec = Time.get_ticks_usec() - hud_started


	hud_cpu_ms = lerpf(hud_cpu_ms, float(hud_usec) / 1000.0, 0.1)
	var other_usec:= maxi(0, Time.get_ticks_usec() - simulation_finished - telemetry_usec - hud_usec)
	main_other_cpu_ms = lerpf(main_other_cpu_ms, float(other_usec) / 1000.0, 0.1)

func _advance_simulation(delta: float) -> void:


	if delta <= 0.0:
		return
	if delta > 0.25:
		simulation_discarded_seconds += delta
		simulation_accumulator = 0.0
		render_timeline.reset()
		return
	simulation_accumulator += delta
	var started:= Time.get_ticks_usec()
	var steps_this_frame:= 0
	while simulation_accumulator + 1e-09 >= SIMULATION_STEP and steps_this_frame < MAX_CATCH_UP_STEPS:
		render_timeline.before_step(sim)
		sim.step(SIMULATION_STEP)
		simulation_accumulator = maxf(0.0, simulation_accumulator - SIMULATION_STEP)
		steps_this_frame += 1
		simulation_steps += 1


	if simulation_accumulator >= SIMULATION_STEP:
		var dropped:= floorf(simulation_accumulator / SIMULATION_STEP) * SIMULATION_STEP
		simulation_discarded_seconds += dropped
		simulation_accumulator -= dropped
	render_timeline.alpha = clampf(simulation_accumulator / SIMULATION_STEP, 0.0, 1.0)
	simulation_cpu_ms = lerpf(simulation_cpu_ms, float(Time.get_ticks_usec() - started) / 1000.0, 0.1)

func _publish_performance() -> void:
	if OS.has_feature("web") and board.has_method("get_performance_stats"):

		var stats:= _performance_snapshot()
		JavaScriptBridge.eval("window.plinkoPerformance = " + JSON.stringify(stats) + ";", true)

func _performance_snapshot() -> Dictionary:
	var stats: Dictionary = board.get_performance_stats()
	stats["build_version"] = 21
	stats["simulation_cpu_ms"] = simulation_cpu_ms
	stats["hud_cpu_ms"] = hud_cpu_ms
	stats["main_other_cpu_ms"] = main_other_cpu_ms
	stats["simulation_steps"] = simulation_steps
	stats["simulation_hz"] = 60
	stats["render_interpolation"] = true
	stats["simulation_discarded_seconds"] = simulation_discarded_seconds
	stats.merge(_renderer_snapshot())
	return stats

func _renderer_snapshot() -> Dictionary:


	var stats:= {"renderer_stats_available": false, "renderer_draw_calls": -1, "renderer_objects": -1}
	if DisplayServer.get_name() == "headless" or not is_inside_tree() or Engine.get_frames_drawn() < 2:
		return stats
	var viewport_rid:= get_viewport().get_viewport_rid()
	var calls:= RenderingServer.viewport_get_render_info(viewport_rid, RenderingServer.VIEWPORT_RENDER_INFO_TYPE_CANVAS, RenderingServer.VIEWPORT_RENDER_INFO_DRAW_CALLS_IN_FRAME)
	var objects:= RenderingServer.viewport_get_render_info(viewport_rid, RenderingServer.VIEWPORT_RENDER_INFO_TYPE_CANVAS, RenderingServer.VIEWPORT_RENDER_INFO_OBJECTS_IN_FRAME)


	if calls > 0 and objects > 0:
		stats["renderer_stats_available"] = true
		stats["renderer_draw_calls"] = calls
		stats["renderer_objects"] = objects
	return stats

func _sync_ui() -> void:
	if not ui_ready:
		return
	var mode: String = sim.state.mode
	board.championship_round = championship.round_index + 1 if championship.enabled else 0
	var placement:= mode == "PLACEMENT"
	var finished:= mode == "FINISHED"
	var mode_changed:= mode != last_mode
	var player_count_changed: bool = sim.player_count != last_player_count
	if finished and championship.enabled:
		championship.commit_round(sim.state.finishOrder)
	if player_count_changed:
		_rebuild_skills()
	if mode_changed or player_count_changed or sim.state.finishOrder.size() != last_rank_count:
		_rebuild_rankings()
	if mode_changed and not player_count_changed:
		_sync_skill_buttons()
	if finished and last_mode == "RACING":
		active_page = "ranking"
	track_page.visible = active_page == "track"
	settings_page.visible = active_page == "lobby"
	ranking_page.visible = active_page == "ranking"
	var remaining:= maxi(0, sim.player_count - int(sim.state.placed))
	quota_label.text = "%d / %d명" % [sim.state.finishOrder.size(), sim.player_count]
	track_hint.text = "장애물 %d / %d개 · 트랙을 탭해 출발 위치 변경" % [remaining, sim.player_count] if sim.state.selected == null else "%s 배치할 곳을 탭하세요" % OBSTACLE_NAMES[OBSTACLE_KEYS.find(str(sim.state.selected))]
	for i in range(OBSTACLE_KEYS.size()):
		var b: Button = buttons["obstacle_" + OBSTACLE_KEYS[i]]
		b.disabled = not placement or remaining == 0
		var selected: bool = sim.state.selected == OBSTACLE_KEYS[i]
		b.text = ("✓ " if selected else "") + OBSTACLE_NAMES[i]
		if not b.has_meta("style_selected") or b.get_meta("style_selected", false) != selected:
			b.set_meta("style_selected", selected)
			b.add_theme_stylebox_override("normal", _box(Color("393156") if selected else Color("182640"), VIOLET if selected else LINE, 12))
	primary_button.disabled = mode == "RACING"
	primary_button.text = "한 번 더!" if finished else "레이스 시작"
	reset_button.text = "로비로"
	reset_button.icon = null
	race_stage_label.text = "GOAL · 도착 완료" if finished else ("02 · 코너 구간" if float(sim.state.cameraX) > 18.0 else "01 · 낙하 구간")
	_sync_header_labels()
	for key in ["count_minus", "count_plus", "count_min", "count_max", "reroll_all", "settings_done", "lobby_track"]:
		buttons[key].disabled = not placement
	buttons["count_minus"].disabled = not placement or sim.player_count <= 1
	buttons["count_plus"].disabled = not placement or sim.player_count >= 50
	count_label.text = "%d명" % sim.player_count
	lobby_count_value.text = str(sim.player_count)
	count_hint.text = "1–50명, 함께 달려요!" if placement else "출발한 참가자와 스킬은 잠겨 있어요"
	lobby_footer_hint.text = "물리 특성도 매 경기 랜덤: 무거움 · 탄력 · 작음"
	hud_time.text = "%.1f s" % float(sim.state.elapsed)
	hud_mode.text = "READY" if placement else ("FINISH" if finished else "LIVE")
	var wind:= Vector2(float(sim.windX), float(sim.windY))
	hud_wind.text = "바람 · 고요" if wind.length() < 10.0 else "바람 %s %.0f" % [("→" if wind.x >= 0.0 else "←"), wind.length()]
	hud_progress.value = _race_progress() * 100.0
	rank_subtitle.text = "%d / %d명 도착 · %.1f초" % [sim.state.finishOrder.size(), sim.player_count, float(sim.state.elapsed)] if not placement else "도착한 순서대로, 전원 기록을 남겨요"
	buttons["race_mode"].disabled = not placement
	buttons["race_mode"].text = "3경기 →" if championship.enabled else "단판 →"
	ranking_retry.text = "다음 경기  →" if championship.enabled and finished and not championship.is_complete() else "한 번 더!  →"
	if championship.enabled:
		rank_subtitle.text = "%d / 3경기 · %s · %d/%d 도착" % [championship.round_index + 1, sim.COURSE_NAMES[championship.round_index], sim.state.finishOrder.size(), sim.player_count]
		rank_title.text = "3경기 종합전 · 점수 순위"
	else:
		rank_title.text = "커피 클럽 명예의 전당"
	ranking_retry.disabled = mode == "RACING"
	announcement_panel.visible = active_page == "track" and float(sim.announcement_time) > 0.0 and str(sim.announcement) != ""
	announcement_label.text = _display_announcement(str(sim.announcement))
	last_mode = mode
	if mode_changed:
		_layout()

func _race_progress() -> float:
	if sim.state.mode == "FINISHED":
		return 1.0
	if sim.state.mode == "PLACEMENT":
		return 0.0
	var progress:= 0.0
	for b in sim.balls:
		var current: float = float(b.get("y", 0.0)) / 3300.0
		if str(b.get("zone", "vertical")) == "horizontal":
			current = 0.47 + clampf((float(b.get("x", 340.0)) - 340.0) / 1600.0, 0.0, 1.0) * 0.53
		if b.get("recorded", false):
			current = 1.0
		progress = maxf(progress, current)
	return clampf(progress, 0.0, 1.0)

func _rect(node: Control, x: float, y: float, width: float, height: float) -> void:
	node.position = Vector2(x, y)
	node.size = Vector2(maxf(0, width), maxf(0, height))

func _layout() -> void:
	if not ui_ready:
		return
	compact_layout = size.y < 720.0
	focus_track = active_page == "track"
	rotate_required = false


	hit_height = 44.0 if compact_layout else 48.0
	for button in buttons.values():
		if is_instance_valid(button):
			button.custom_minimum_size = Vector2(44, hit_height)
			button.add_theme_font_size_override("font_size", 14 if size.x < 390 else 16)
	for card in skill_cards:
		card.custom_minimum_size.y = 72.0 if compact_layout else 78.0
	var top:= 56.0
	var outer:= 12.0 if size.x < 700 else 24.0
	var width:= minf(size.x - 2.0 * outer, 1060.0)
	var x:= (size.x - width) * 0.5
	title_label.visible = false
	edition_label.visible = false
	brand_label.visible = false
	header_title.visible = active_page != "track"
	header_stage.visible = false
	lobby_flag.visible = active_page == "lobby"
	lobby_subtitle.visible = active_page == "lobby"
	lobby_signature.visible = active_page == "lobby" and size.x >= 390 and size.y >= 480
	header_title.add_theme_font_size_override("font_size", 19)
	_rect(header_title, 14 if active_page == "lobby" else 64, 7, maxf(0, size.x - 118 if active_page == "lobby" else size.x - 172), 42)
	header_title.text_overrun_behavior = TextServer.OVERRUN_TRIM_ELLIPSIS
	tab_buttons["track"].visible = active_page == "ranking"
	tab_buttons["settings"].visible = active_page == "track"
	tab_buttons["ranking"].visible = active_page == "track" and sim.state.mode != "PLACEMENT"
	_rect(tab_buttons["track"], 8, 4, 44, 48)
	_rect(tab_buttons["settings"], 8, 4, 44, 48)
	_rect(tab_buttons["ranking"], size.x - 84, size.y - 56, 76, 48)
	_rect(track_page, 0, top, size.x, maxf(100, size.y - top))
	var lobby_top:= 56.0 if size.y < 480.0 else (68.0 if size.x < 440.0 else 78.0)
	_rect(settings_page, x, lobby_top, width, maxf(100, size.y - lobby_top - 14))
	if active_page == "lobby":
		var flag_size:= 28.0 if size.x < 440 else 32.0
		var title_x:= x + flag_size + 12
		var title_size:= 22 if size.x < 440 else 26
		header_title.add_theme_font_size_override("font_size", title_size)
		_rect(lobby_flag, x + 1, 8, flag_size, flag_size + 5)
		_rect(header_title, title_x, 3, maxf(0, size.x - title_x - 108), 38)
		_rect(lobby_subtitle, title_x + 1, 36, width - flag_size - 24, 22)
		lobby_subtitle.visible = size.y >= 480
		lobby_subtitle.add_theme_font_size_override("font_size", 12 if size.x < 440 else 13)
		_rect(lobby_signature, maxf(x, size.x - 185), 46 if size.x < 440 else 48, 169, 22)
	_rect(ranking_page, x, top + 6, width, maxf(100, size.y - top - 18))
	_layout_track(track_page.size.x, track_page.size.y)
	_layout_settings(width, settings_page.size.y)
	_layout_rankings(width, ranking_page.size.y)
	sidebar.visible = false
	rotate_panel.visible = false
	_sync_header_labels()
	queue_redraw()

func _layout_phone_header() -> void:

	pass

func _layout_track(width: float, height: float) -> void:
	var placement: bool = sim.state.mode == "PLACEMENT"
	var footer:= hit_height * 2.0 + 42.0 if placement else 0.0
	var board_height:= maxf(100, height - footer)


	board.presentation_world_width = maxf(380.0, width * 600.0 / board_height)
	board.custom_minimum_size = Vector2(80, 100)
	_rect(board, 0, 0, width, board_height)
	_layout_reference_hud(width)
	primary_button.visible = placement
	reset_button.visible = placement
	track_hint.visible = placement
	race_status_panel.visible = false
	race_stage_label.visible = false
	var inset:= 8.0
	var tools_y:= height - hit_height * 2.0 - 14.0
	var button_y:= height - hit_height - 6.0
	track_hint.text_overrun_behavior = TextServer.OVERRUN_TRIM_ELLIPSIS
	track_hint.horizontal_alignment = HORIZONTAL_ALIGNMENT_LEFT
	track_hint.add_theme_font_size_override("font_size", 13)
	_rect(track_hint, inset, tools_y - 28, width - inset * 2, 24)
	var obstacle_width:= (width - inset * 2.0 - 18.0) / 4.0
	for i in range(4):
		var button: Button = buttons["obstacle_" + OBSTACLE_KEYS[i]]
		button.visible = placement
		_rect(button, inset + i * (obstacle_width + 6), tools_y, obstacle_width, hit_height)
	_rect(primary_button, inset, button_y, width - 108, hit_height)
	_rect(reset_button, width - 92, button_y, 84, hit_height)
	var announcement_width:= minf(width - 16, 450.0)
	_rect(announcement_panel, (width - announcement_width) * 0.5, 12, announcement_width, 36)
	announcement_label.add_theme_font_size_override("font_size", 14)
	_rect(announcement_label, 10, 0, announcement_width - 20, 36)

func _layout_phone_track(width: float, height: float) -> void:
	_layout_track(width, height)

func _layout_reference_hud(width: float) -> void:

	hud_time_panel.visible = false
	hud_time_caption.visible = false
	hud_mode.visible = false
	hud_wind_panel.visible = false
	hud_wind_icon.visible = false
	hud_wind.visible = false
	hud_time.add_theme_font_size_override("font_size", 22)
	hud_time.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	_rect(hud_time, 62, -52, 82, 48)
	quota_label.add_theme_font_size_override("font_size", 13)
	quota_label.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	quota_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_rect(quota_label, 143, -52, 68, 48)
	_rect(hud_progress, 0, 0, width, 3)
	for marker in progress_markers:
		marker.visible = false

func _layout_settings(width: float, height: float) -> void:
	var wide:= width >= 680.0 or (size.x > size.y and width >= 540.0)
	var setup_width:= (268.0 if width < 650 else 320.0) if wide else width
	var small:= setup_width < 360.0
	var tight:= height < 350.0
	var pad:= 12.0 if small else 16.0
	var setup_height:= 152.0 if compact_layout else 164.0
	_rect(lobby_card, 0, 0, setup_width, setup_height)
	var title_size:= 18 if setup_width < 300 else (20 if small else 22)
	var member_size:= 22.0 if small else 26.0
	_rect(lobby_member_icon, pad, 9, member_size, member_size)
	settings_title.add_theme_font_size_override("font_size", title_size)
	_rect(settings_title, pad + member_size + 8, 4, setup_width - pad * 2 - member_size - 8, 31)
	count_hint.add_theme_font_size_override("font_size", 12 if small else 13)
	var hint_x: float = pad
	var badge_width:= 76.0 if small else 86.0
	var badge_height:= 28.0 if small else 30.0
	_rect(count_hint, hint_x, 34, setup_width - pad - badge_width - hint_x - 8, 24)
	_rect(lobby_count_badge, setup_width - pad - badge_width, 32, badge_width, badge_height)
	_rect(lobby_count_icon, 7, 6, 16, 16)
	_rect(lobby_count_value, 26, 0, 25 if small else 34, badge_height)
	lobby_count_value.add_theme_font_size_override("font_size", 18 if small else 20)
	_rect(lobby_count_limit, badge_width - 29, 1, 28, badge_height - 2)
	lobby_count_limit.add_theme_font_size_override("font_size", 11 if small else 12)
	var count_y:= 64.0
	var control_height:= hit_height
	var step_width:= 44.0 if small else 48.0
	var count_font:= 24 if setup_width < 300 else (28 if small else 30)
	var number_width:= ceilf(KOREAN_FONT.get_string_size("50명", HORIZONTAL_ALIGNMENT_LEFT, -1, count_font).x) + 4
	count_label.add_theme_font_size_override("font_size", count_font)
	_rect(buttons["count_minus"], pad, count_y, step_width, control_height)
	_rect(count_label, pad + step_width + 1, count_y, number_width, control_height)
	_rect(buttons["count_plus"], pad + step_width + number_width + 2, count_y, step_width, control_height)
	buttons["count_minus"].add_theme_font_size_override("font_size", 24 if small else 28)
	buttons["count_plus"].add_theme_font_size_override("font_size", 24 if small else 28)
	var quick_width:= 44.0 if small else 48.0
	var quick_gap:= 5.0 if small else 9.0
	var quick_y:= count_y + (control_height - hit_height) * 0.5
	_rect(buttons["count_min"], setup_width - pad - quick_width * 2 - quick_gap, quick_y, quick_width, hit_height)
	_rect(buttons["count_max"], setup_width - pad - quick_width, quick_y, quick_width, hit_height)
	buttons["count_min"].add_theme_font_size_override("font_size", 12 if small else 14)
	buttons["count_max"].add_theme_font_size_override("font_size", 12 if small else 14)
	var rules_height:= 28.0
	var rules_y:= setup_height - rules_height - 8
	_rect(lobby_rules_panel, pad, rules_y, setup_width - pad * 2, rules_height)
	var rule_font:= 10 if setup_width < 320 else 11
	var icon_size:= 12.0 if small else 14.0
	var rule_x:= 8.0
	var rule_gap:= 6.0 if small else 10.0
	for i in range(lobby_rule_labels.size()):
		lobby_rule_labels[i].add_theme_font_size_override("font_size", rule_font)
		var text_width:= ceilf(KOREAN_FONT.get_string_size(lobby_rule_labels[i].text, HORIZONTAL_ALIGNMENT_LEFT, -1, rule_font).x)
		_rect(lobby_rule_icons[i], rule_x, (rules_height - icon_size) * 0.5, icon_size, icon_size)
		_rect(lobby_rule_labels[i], rule_x + icon_size + 4, 0, text_width + 1, rules_height)
		lobby_rule_labels[i].vertical_alignment = VERTICAL_ALIGNMENT_CENTER
		rule_x += icon_size + 4 + text_width + rule_gap
	var list_x:= setup_width + 18.0 if wide else 0.0
	var list_width:= width - list_x
	var heading_y:= 0.0 if wide else setup_height + 6.0
	var heading_icon_size:= 19.0 if list_width >= 310 else 0.0
	lobby_players_icon.visible = heading_icon_size > 0
	_rect(lobby_players_icon, list_x + 2, heading_y + 10, heading_icon_size, heading_icon_size)
	lobby_players_title.text = "랜덤 스킬" if list_width < 310 else "참가자 · 랜덤 스킬"
	lobby_players_title.add_theme_font_size_override("font_size", 13 if list_width < 390 else 16)
	lobby_players_title.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	var reroll_width:= 124.0 if list_width < 390 else 145.0
	buttons["reroll_all"].add_theme_font_size_override("font_size", 12 if list_width < 390 else 14)
	_rect(lobby_players_title, list_x + heading_icon_size + 7, heading_y, list_width - reroll_width - heading_icon_size - 14, hit_height)
	_rect(buttons["reroll_all"], width - reroll_width, heading_y, reroll_width, hit_height)
	var scroll_y:= heading_y + hit_height + 6.0
	var footer_height:= 48.0 if tight else 52.0
	var footer_y:= height - footer_height
	_rect(skill_scroll, list_x, scroll_y, list_width, maxf(50, footer_y - scroll_y - 10))
	lobby_footer_hint.visible = wide and not tight
	_rect(lobby_footer_hint, 8, setup_height + 14, setup_width - 16, 46)
	_rect(lobby_footer_panel, -2, footer_y - 10, width + 4, footer_height + 24)
	var footer_gap:= 6.0 if width < 440 else 12.0
	var optional_width:= minf(180.0, floorf(width * 0.24))
	var mode_width:= minf(180.0, floorf(width * 0.26))
	_rect(buttons["lobby_track"], 0, footer_y, optional_width, footer_height)
	_rect(buttons["race_mode"], optional_width + footer_gap, footer_y, mode_width, footer_height)
	var start_x:= optional_width + mode_width + footer_gap * 2.0
	_rect(buttons["settings_done"], start_x, footer_y, width - start_x, footer_height)
	buttons["lobby_track"].text = "배치" if width < 440 else "장애물 배치"
	buttons["settings_done"].text = "출발" if width < 440 else "레이스 시작"
	buttons["lobby_track"].add_theme_font_size_override("font_size", 13 if width < 440 else 16)
	buttons["race_mode"].add_theme_font_size_override("font_size", 13 if width < 440 else 16)
	buttons["lobby_track"].add_theme_constant_override("icon_max_width", 16 if width < 440 else 22)
	buttons["lobby_track"].add_theme_constant_override("h_separation", 4 if width < 440 else 10)
	buttons["settings_done"].add_theme_font_size_override("font_size", 17)
	buttons["settings_done"].add_theme_constant_override("icon_max_width", 20)
	_rect(lobby_start_checkers, buttons["settings_done"].size.x - footer_height * 0.75, 5, footer_height * 0.75 - 4, footer_height - 10)
	for i in range(skill_cards.size()):
		_layout_player_card(i)

func _layout_rankings(width: float, height: float) -> void:
	var wide:= width >= 680 or (size.x > size.y and width >= 540)
	var inner:= minf(width, 860.0)
	var x:= (width - inner) * 0.5
	var tight:= height < 500
	rank_title.add_theme_font_size_override("font_size", 22 if width < 390 else 26)
	winner_name.add_theme_font_size_override("font_size", 21 if width < 390 else 26)
	_rect(rank_title, x + 4, 0, inner - 8, 36)
	_rect(rank_subtitle, x + 4, 38, inner - 8, 24)
	var spotlight_width:= (245.0 if width < 650 else 290.0) if wide else inner
	if spotlight_width < 270:
		winner_name.add_theme_font_size_override("font_size", 20)
	var spotlight_y:= 72.0
	var spotlight_height:= 90.0 if tight else 126.0
	_rect(rank_spotlight, x, spotlight_y, spotlight_width, spotlight_height)
	_rect(winner_title, 16, 7, spotlight_width - 32, 22)
	_rect(winner_name, 16, 30, spotlight_width - 32, 34)
	_rect(winner_time, 16, 64 if tight else 86, spotlight_width - 32, 24)
	var list_x:= x + spotlight_width + 16 if wide else x
	var list_y:= spotlight_y if wide else spotlight_y + spotlight_height + 12
	var list_width:= inner - spotlight_width - 16 if wide else inner
	_rect(rank_scroll, list_x, list_y, list_width, maxf(50, height - list_y - hit_height - 12))
	_rect(ranking_retry, x, height - hit_height, inner - 120, hit_height)
	_rect(ranking_track, x + inner - 112, height - hit_height, 112, hit_height)

func _draw() -> void:
	draw_rect(Rect2(Vector2.ZERO, size), INK)
	if active_page == "track":
		return


	for i in range(24):
		var t:= float(i) / 23.0
		var band_color:= Color("071526").lerp(Color("0b263a"), sin(t * PI) * 0.45)
		draw_rect(Rect2(0, size.y * float(i) / 24.0, size.x, size.y / 24.0 + 1), band_color)
