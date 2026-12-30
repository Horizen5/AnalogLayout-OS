// Auto-generated from user bk.il (802 bindings across 21 contexts, sanitized)
export const BK_FULL_MAP = {
  "Layout": {
    "none": {
      "!": {
        "raw": "<Key>!",
        "cmd": "CreatePinsOnNets()",
        "zh": "批量Pin⚠",
        "en": "MkPins⚠",
        "tag": "ext"
      },
      "#": {
        "raw": "<Key>#",
        "cmd": "CopyBottomLabelFromInstOrMosaic()",
        "zh": "拷底Label⚠",
        "en": "CpLabel⚠",
        "tag": "ext"
      },
      "$": {
        "raw": "<Key>$",
        "cmd": "Poly_Via()",
        "zh": "Poly孔⚠",
        "en": "PolyVia⚠",
        "tag": "ext"
      },
      "'": {
        "raw": "<Key>'",
        "cmd": "hiUpdateMagOptions()",
        "zh": "放大镜设",
        "en": "Mag Opt",
        "tag": "default"
      },
      "+": {
        "raw": "<Key>+",
        "cmd": "leIncrementStopLevelByOne(hiGetCurrentWindow())",
        "zh": "展开一层",
        "en": "Lvl +1",
        "tag": "default"
      },
      ",": {
        "raw": "<Key>,",
        "cmd": "_leRotateOrFlip(\"R90\")",
        "zh": "旋 90°",
        "en": "Rot 90°",
        "tag": "custom"
      },
      "-": {
        "raw": "<Key>-",
        "cmd": "leDecrementStopLevelByOne(hiGetCurrentWindow())",
        "zh": "收起一层",
        "en": "Lvl -1",
        "tag": "default"
      },
      ".": {
        "raw": "<Key>.",
        "cmd": "leToggleMagnifier()",
        "zh": "放大镜",
        "en": "Magnifier",
        "tag": "conflict"
      },
      "0": {
        "raw": "<Key>0",
        "cmd": "leHiUnmarkNetAll()",
        "zh": "清全网",
        "en": "Unmark All",
        "tag": "conflict"
      },
      "1": {
        "raw": "<Key>1",
        "cmd": "leHiMakeCell()",
        "zh": "建Cell",
        "en": "Make Cell",
        "tag": "conflict"
      },
      "2": {
        "raw": "<Key>2",
        "cmd": "leHiFlatten()",
        "zh": "打平",
        "en": "Flatten",
        "tag": "conflict"
      },
      "3": {
        "raw": "<Key>3",
        "cmd": "leHiModifyCorner()",
        "zh": "改拐角",
        "en": "Mod Corner",
        "tag": "conflict"
      },
      "4": {
        "raw": "<Key>4",
        "cmd": "leHiConvertShapeToPolygon()",
        "zh": "转多边形",
        "en": "→Polygon",
        "tag": "conflict"
      },
      "5": {
        "raw": "<Key>5",
        "cmd": "leHiMarkNet()",
        "zh": "高亮网",
        "en": "Mark Net",
        "tag": "conflict"
      },
      "6": {
        "raw": "<Key>6",
        "cmd": "leHiUnmarkNet()",
        "zh": "消单网",
        "en": "Unmark Net",
        "tag": "conflict"
      },
      "7": {
        "raw": "<Key>7",
        "cmd": "leHiMoveOrigin()",
        "zh": "移原点",
        "en": "Move Origin",
        "tag": "conflict"
      },
      "8": {
        "raw": "<Key>8",
        "cmd": "leHiLayerGen()",
        "zh": "层生成",
        "en": "LayerGen",
        "tag": "conflict"
      },
      "9": {
        "raw": "<Key>9",
        "cmd": "leHiConvertPolygonToPath()",
        "zh": "转Path",
        "en": "→Path",
        "tag": "conflict"
      },
      "@": {
        "raw": "<Key>@",
        "cmd": "AlignNetsToVias()",
        "zh": "对齐孔⚠",
        "en": "AlnVia⚠",
        "tag": "ext"
      },
      "A": {
        "raw": "<Key>A",
        "cmd": "leHiQuickAlign()",
        "zh": "快速对齐",
        "en": "Quick Align",
        "tag": "conflict"
      },
      "B": {
        "raw": "<Key>B",
        "cmd": "leReturnToLevel()",
        "zh": "返回指定层",
        "en": "Return Lvl",
        "tag": "conflict"
      },
      "BACKSPACE": {
        "raw": "<Key>BackSpace",
        "cmd": "deletePoint()",
        "zh": "删点",
        "en": "Del Pt",
        "tag": "conflict"
      },
      "C": {
        "raw": "<Key>C",
        "cmd": "leHiCopy()",
        "zh": "复制",
        "en": "Copy",
        "tag": "conflict"
      },
      "D": {
        "raw": "<Key>D",
        "cmd": "geSubSelectPoint()",
        "zh": "点取消",
        "en": "Desel Pt",
        "tag": "conflict"
      },
      "DELETE": {
        "raw": "<Key>Delete",
        "cmd": "leHiDelete()",
        "zh": "删除",
        "en": "Delete",
        "tag": "conflict"
      },
      "DOWN": {
        "raw": "<Key>Down",
        "cmd": "geScroll(nil \"s\"    nil)",
        "zh": "平移",
        "en": "Scroll",
        "tag": "default"
      },
      "E": {
        "raw": "<Key>E",
        "cmd": "leHiEditDisplayOptions()",
        "zh": "显示选项",
        "en": "Disp Opt",
        "tag": "conflict"
      },
      "F": {
        "raw": "<Key>F",
        "cmd": "hiZoomAbsoluteScale(hiGetCurrentWindow() 0.9)",
        "zh": "全图适应",
        "en": "Zoom Fit",
        "tag": "conflict"
      },
      "F1": {
        "raw": "<Key>F1",
        "cmd": "hiHelp('window deGetAppInfo(deGetEditViewType(hiGetCurrentWindow()))->appName)",
        "zh": "帮助",
        "en": "Help",
        "tag": "default"
      },
      "F11": {
        "raw": "<Key>F11",
        "cmd": "deToggleAssistants()",
        "zh": "侧边助手",
        "en": "Assistants",
        "tag": "conflict"
      },
      "F2": {
        "raw": "<Key>F2",
        "cmd": "geSave()",
        "zh": "保存",
        "en": "Save",
        "tag": "default"
      },
      "F3": {
        "raw": "<Key>F3",
        "cmd": "leHiSaveACopy(hiGetCurrentWindow())",
        "zh": "另存副本⚠",
        "en": "SaveCopy⚠",
        "tag": "conflict"
      },
      "F4": {
        "raw": "<Key>F4",
        "cmd": "geTogglePartialSelect()",
        "zh": "全/半选",
        "en": "Part Sel",
        "tag": "default"
      },
      "F5": {
        "raw": "<Key>F5",
        "cmd": "deFileOpen()",
        "zh": "打开文件",
        "en": "Open",
        "tag": "default"
      },
      "F6": {
        "raw": "<Key>F6",
        "cmd": "leToggleMaintainConnections()",
        "zh": "保持连线",
        "en": "Keep Conn",
        "tag": "conflict"
      },
      "F7": {
        "raw": "<Key>F7",
        "cmd": "leHiEditDRDRuleOptions()",
        "zh": "DRD选项",
        "en": "DRD Opt",
        "tag": "default"
      },
      "F9": {
        "raw": "<Key>F9",
        "cmd": "geToggleDisplayResolution()",
        "zh": "显示精度",
        "en": "Disp Res",
        "tag": "default"
      },
      "G": {
        "raw": "<Key>G",
        "cmd": "leToggleGravity()",
        "zh": "吸附开关",
        "en": "Gravity",
        "tag": "conflict"
      },
      "H": {
        "raw": "<Key>H",
        "cmd": "leHiRepeatCopy()",
        "zh": "重复复制",
        "en": "Repeat Copy",
        "tag": "conflict"
      },
      "I": {
        "raw": "<Key>I",
        "cmd": "leHiCreateInst()",
        "zh": "实例Inst",
        "en": "Instance",
        "tag": "conflict"
      },
      "J": {
        "raw": "<Key>J",
        "cmd": "geSelObjectsPartiallySelected()",
        "zh": "选半选对象",
        "en": "Sel Partial",
        "tag": "default"
      },
      "K": {
        "raw": "<Key>K",
        "cmd": "leHiCreateMeasurement()",
        "zh": "标尺",
        "en": "Ruler",
        "tag": "default"
      },
      "KP_ADD": {
        "raw": "<Key>KP_Add",
        "cmd": "leHiSetRefPoint()",
        "zh": "设参考点",
        "en": "Set Ref",
        "tag": "default"
      },
      "KP_DIVIDE": {
        "raw": "<Key>KP_Divide",
        "cmd": "drdAddTarget()",
        "zh": "加DRD目标",
        "en": "DRD +Tgt",
        "tag": "default"
      },
      "KP_ENTER": {
        "raw": "<Key>KP_Enter",
        "cmd": "mouseAddPt()",
        "zh": "mouseAddPt()",
        "en": "mouseAddPt()",
        "tag": "default"
      },
      "KP_EQUAL": {
        "raw": "<Key>KP_Equal",
        "cmd": "legRpDelta = 0.5",
        "zh": "步距设定",
        "en": "Step Size",
        "tag": "default"
      },
      "KP_MULTIPLY": {
        "raw": "<Key>KP_Multiply",
        "cmd": "drdRemoveTarget()",
        "zh": "删DRD目标",
        "en": "DRD -Tgt",
        "tag": "default"
      },
      "KP_SUBTRACT": {
        "raw": "<Key>KP_Subtract",
        "cmd": "leSetRefPointInactive(geGetEditCellView())",
        "zh": "关参考点",
        "en": "Clr Ref",
        "tag": "default"
      },
      "L": {
        "raw": "<Key>L",
        "cmd": "leHiCreateLabel(hiGetCurrentWindow() leGetEnv(\"labelMode\"))",
        "zh": "标签Label",
        "en": "Label",
        "tag": "conflict"
      },
      "LEFT": {
        "raw": "<Key>Left",
        "cmd": "geScroll(nil \"w\"    nil)",
        "zh": "平移",
        "en": "Scroll",
        "tag": "default"
      },
      "M": {
        "raw": "<Key>M",
        "cmd": "leHiMove()",
        "zh": "移动",
        "en": "Move",
        "tag": "conflict"
      },
      "N": {
        "raw": "<Key>N",
        "cmd": "leCycleSnapModes()",
        "zh": "正交/45°",
        "en": "Snap Mode",
        "tag": "conflict"
      },
      "O": {
        "raw": "<Key>O",
        "cmd": "leHiCreateVia()",
        "zh": "通孔Via",
        "en": "Via",
        "tag": "conflict"
      },
      "P": {
        "raw": "<Key>P",
        "cmd": "leHiCreatePath()",
        "zh": "Path",
        "en": "Path",
        "tag": "conflict"
      },
      "Q": {
        "raw": "<Key>Q",
        "cmd": "leHiEditProp()",
        "zh": "属性",
        "en": "Props",
        "tag": "conflict"
      },
      "R": {
        "raw": "<Key>R",
        "cmd": "leHiCreateRect()",
        "zh": "矩形",
        "en": "Rect",
        "tag": "conflict"
      },
      "R11": {
        "raw": "<Key>R11",
        "cmd": "geScroll(nil \"\"    nil)",
        "zh": "平移",
        "en": "Scroll",
        "tag": "default"
      },
      "R13": {
        "raw": "<Key>R13",
        "cmd": "geScroll(nil \"sw\"    nil)",
        "zh": "平移",
        "en": "Scroll",
        "tag": "default"
      },
      "R15": {
        "raw": "<Key>R15",
        "cmd": "geScroll(nil \"se\"    nil)",
        "zh": "平移",
        "en": "Scroll",
        "tag": "default"
      },
      "R4": {
        "raw": "<Key>R4",
        "cmd": "legRpDelta = 0.5",
        "zh": "步距设定",
        "en": "Step Size",
        "tag": "default"
      },
      "R5": {
        "raw": "<Key>R5",
        "cmd": "legRpDelta = 1.0",
        "zh": "步距设定",
        "en": "Step Size",
        "tag": "default"
      },
      "R6": {
        "raw": "<Key>R6",
        "cmd": "legRpDelta = 2.0",
        "zh": "步距设定",
        "en": "Step Size",
        "tag": "default"
      },
      "R7": {
        "raw": "<Key>R7",
        "cmd": "geScroll(nil \"nw\"    nil)",
        "zh": "平移",
        "en": "Scroll",
        "tag": "default"
      },
      "R9": {
        "raw": "<Key>R9",
        "cmd": "geScroll(nil \"ne\"    nil)",
        "zh": "平移",
        "en": "Scroll",
        "tag": "default"
      },
      "RIGHT": {
        "raw": "<Key>Right",
        "cmd": "geScroll(nil \"e\"    nil)",
        "zh": "平移",
        "en": "Scroll",
        "tag": "default"
      },
      "S": {
        "raw": "<Key>S",
        "cmd": "leHiStretch()",
        "zh": "拉伸",
        "en": "Stretch",
        "tag": "conflict"
      },
      "T": {
        "raw": "<Key>T",
        "cmd": "leHiLayerTap()",
        "zh": "吸层",
        "en": "Layer Tap",
        "tag": "conflict"
      },
      "TAB": {
        "raw": "<Key>Tab",
        "cmd": "hiPan()",
        "zh": "抓手平移",
        "en": "Pan",
        "tag": "default"
      },
      "U": {
        "raw": "<Key>U",
        "cmd": "hiUndo()",
        "zh": "撤销",
        "en": "Undo",
        "tag": "default"
      },
      "UP": {
        "raw": "<Key>Up",
        "cmd": "geScroll(nil \"n\"    nil)",
        "zh": "平移",
        "en": "Scroll",
        "tag": "default"
      },
      "V": {
        "raw": "<Key>V",
        "cmd": "leHiAttach()",
        "zh": "附着",
        "en": "Attach",
        "tag": "conflict"
      },
      "W": {
        "raw": "<Key>W",
        "cmd": "hiPrevWinView(hiGetCurrentWindow())",
        "zh": "上个视图",
        "en": "Prev View",
        "tag": "conflict"
      },
      "X": {
        "raw": "<Key>X",
        "cmd": "leHiEditInPlace()",
        "zh": "就地编辑",
        "en": "Edit InPlace",
        "tag": "conflict"
      },
      "Y": {
        "raw": "<Key>Y",
        "cmd": "leHiYank()",
        "zh": "Yank",
        "en": "Yank",
        "tag": "default"
      },
      "Z": {
        "raw": "<Key>Z",
        "cmd": "hiZoomIn()",
        "zh": "框选放大",
        "en": "Zoom In",
        "tag": "default"
      },
      "[": {
        "raw": "<Key>[",
        "cmd": "mgc_custom_menus_run_menu_cmd(\"DRC\" \"::CalibreInterface::execCalibre DRC\" 'nil ?code \"\")",
        "zh": "Calibre DRC⚠",
        "en": "DRC⚠",
        "tag": "ext"
      },
      "]": {
        "raw": "<Key>]",
        "cmd": "mgc_custom_menus_run_menu_cmd(\"LVS\" \"::CalibreInterface::execCalibre LVS\" 'nil ?code \"\")",
        "zh": "Calibre LVS⚠",
        "en": "LVS⚠",
        "tag": "ext"
      },
      "SPACE": {
        "raw": "<Key>space",
        "cmd": "leHiAddWireVia(hiGetCurrentWindow())",
        "zh": "打孔换层",
        "en": "Wire Via",
        "tag": "conflict"
      }
    },
    "shift": {
      "A": {
        "raw": "Shift<Key>A",
        "cmd": "geSelectArea()",
        "zh": "区域选",
        "en": "Sel Area",
        "tag": "conflict"
      },
      "B": {
        "raw": "Shift<Key>B",
        "cmd": "leReturn()",
        "zh": "返回上层",
        "en": "Return",
        "tag": "conflict"
      },
      "C": {
        "raw": "Shift<Key>C",
        "cmd": "leHiChop()",
        "zh": "裁剪 Chop",
        "en": "Chop",
        "tag": "default"
      },
      "D": {
        "raw": "Shift<Key>D",
        "cmd": "geSubSelectBox()",
        "zh": "框取消",
        "en": "Desel Box",
        "tag": "conflict"
      },
      "DOWN": {
        "raw": "Shift<Key>Down",
        "cmd": "leMoveCursor(0           -legRpDelta)",
        "zh": "步距设定",
        "en": "Step Size",
        "tag": "default"
      },
      "E": {
        "raw": "Shift<Key>E",
        "cmd": "leHiEditEditorOptions()",
        "zh": "编辑选项",
        "en": "Edit Opt",
        "tag": "conflict"
      },
      "F": {
        "raw": "Shift<Key>F",
        "cmd": "hiGetCurrentWindow()->stopLevel = dbGetMaxHierDepth()-1",
        "zh": "显最底层",
        "en": "Max Depth",
        "tag": "conflict"
      },
      "F11": {
        "raw": "Shift<Key>F11",
        "cmd": "deToggleToolbars() deToggleAssistants()",
        "zh": "工具栏",
        "en": "Toolbars",
        "tag": "conflict"
      },
      "F4": {
        "raw": "Shift<Key>F4",
        "cmd": "geToggleAreaSelectOption()",
        "zh": "框选模式",
        "en": "Area Opt",
        "tag": "default"
      },
      "F5": {
        "raw": "Shift<Key>F5",
        "cmd": "leFullSelectFigOfSelSet()",
        "zh": "全选父体",
        "en": "Full Sel",
        "tag": "default"
      },
      "G": {
        "raw": "Shift<Key>G",
        "cmd": "leHiCreateGuardRing()",
        "zh": "保护环",
        "en": "Guard Ring",
        "tag": "conflict"
      },
      "I": {
        "raw": "Shift<Key>I",
        "cmd": "leHiGuidedRoutingReverseEnvelope(hiGetCurrentWindow())",
        "zh": "leHiGuidedRo",
        "en": "leHiGuidedRout",
        "tag": "default"
      },
      "K": {
        "raw": "Shift<Key>K",
        "cmd": "leHiClearMeasurement()",
        "zh": "清标尺",
        "en": "Clr Ruler",
        "tag": "default"
      },
      "LEFT": {
        "raw": "Shift<Key>Left",
        "cmd": "leMoveCursor(-legRpDelta           0)",
        "zh": "步距设定",
        "en": "Step Size",
        "tag": "default"
      },
      "M": {
        "raw": "Shift<Key>M",
        "cmd": "leHiMerge()",
        "zh": "合并图形",
        "en": "Merge",
        "tag": "conflict"
      },
      "N": {
        "raw": "Shift<Key>N",
        "cmd": "leGetCoordinateForm()",
        "zh": "坐标窗",
        "en": "Coord Form",
        "tag": "conflict"
      },
      "O": {
        "raw": "Shift<Key>O",
        "cmd": "leHiRotate()",
        "zh": "旋转",
        "en": "Rotate",
        "tag": "conflict"
      },
      "P": {
        "raw": "Shift<Key>P",
        "cmd": "leHiCreatePolygon()",
        "zh": "多边形",
        "en": "Polygon",
        "tag": "default"
      },
      "Q": {
        "raw": "Shift<Key>Q",
        "cmd": "leEditDesignProperties()",
        "zh": "单元属性",
        "en": "Cell Props",
        "tag": "conflict"
      },
      "R": {
        "raw": "Shift<Key>R",
        "cmd": "leHiReShape()",
        "zh": "重塑",
        "en": "Reshape",
        "tag": "default"
      },
      "R11": {
        "raw": "Shift<Key>R11",
        "cmd": "leMoveCursorToRefPoint()",
        "zh": "光标回参",
        "en": "Cur→Ref",
        "tag": "default"
      },
      "R13": {
        "raw": "Shift<Key>R13",
        "cmd": "leMoveCursor(-legRpDelta -legRpDelta)",
        "zh": "步距设定",
        "en": "Step Size",
        "tag": "default"
      },
      "R15": {
        "raw": "Shift<Key>R15",
        "cmd": "leMoveCursor( legRpDelta -legRpDelta)",
        "zh": "步距设定",
        "en": "Step Size",
        "tag": "default"
      },
      "R7": {
        "raw": "Shift<Key>R7",
        "cmd": "leMoveCursor(-legRpDelta  legRpDelta)",
        "zh": "步距设定",
        "en": "Step Size",
        "tag": "default"
      },
      "R9": {
        "raw": "Shift<Key>R9",
        "cmd": "leMoveCursor( legRpDelta  legRpDelta)",
        "zh": "步距设定",
        "en": "Step Size",
        "tag": "default"
      },
      "RIGHT": {
        "raw": "Shift<Key>Right",
        "cmd": "leMoveCursor( legRpDelta           0)",
        "zh": "步距设定",
        "en": "Step Size",
        "tag": "default"
      },
      "S": {
        "raw": "Shift<Key>S",
        "cmd": "leHiSearch()",
        "zh": "搜索",
        "en": "Search",
        "tag": "conflict"
      },
      "T": {
        "raw": "Shift<Key>T",
        "cmd": "leHiTree()",
        "zh": "层次树",
        "en": "Hier Tree",
        "tag": "conflict"
      },
      "U": {
        "raw": "Shift<Key>U",
        "cmd": "hiRedo()",
        "zh": "重做",
        "en": "Redo",
        "tag": "default"
      },
      "UP": {
        "raw": "Shift<Key>Up",
        "cmd": "leMoveCursor(          0  legRpDelta)",
        "zh": "步距设定",
        "en": "Step Size",
        "tag": "default"
      },
      "V": {
        "raw": "Shift<Key>V",
        "cmd": "deToggleAssistantVisibility(\"World View\")",
        "zh": "缩略图",
        "en": "World View",
        "tag": "conflict"
      },
      "W": {
        "raw": "Shift<Key>W",
        "cmd": "hiNextWinView(hiGetCurrentWindow())",
        "zh": "下个视图",
        "en": "Next View",
        "tag": "conflict"
      },
      "X": {
        "raw": "Shift<Key>X",
        "cmd": "leHiDescend()",
        "zh": "进入子层",
        "en": "Descend",
        "tag": "conflict"
      },
      "Y": {
        "raw": "Shift<Key>Y",
        "cmd": "leHiPaste()",
        "zh": "粘贴",
        "en": "Paste",
        "tag": "default"
      },
      "Z": {
        "raw": "Shift<Key>Z",
        "cmd": "hiZoomRelativeScale(hiGetCurrentWindow() 0.5)",
        "zh": "缩小0.5×",
        "en": "Zoom -",
        "tag": "conflict"
      }
    },
    "ctrl": {
      "A": {
        "raw": "Ctrl<Key>A",
        "cmd": "geSelectAllFig()",
        "zh": "全选",
        "en": "Select All",
        "tag": "conflict"
      },
      "B": {
        "raw": "Ctrl<Key>B",
        "cmd": "leBalloonToggleOnOff()",
        "zh": "悬停信息",
        "en": "Balloon",
        "tag": "conflict"
      },
      "C": {
        "raw": "Ctrl<Key>C",
        "cmd": "mgc_rve_end_enter_function_binding(\"Layout\")",
        "zh": "结束RVE",
        "en": "End RVE",
        "tag": "default"
      },
      "D": {
        "raw": "Ctrl<Key>D",
        "cmd": "geDeselectAllFig()",
        "zh": "全取消",
        "en": "Desel All",
        "tag": "conflict"
      },
      "DOWN": {
        "raw": "Ctrl<Key>Down",
        "cmd": "geScroll(nil \"s\"    t)",
        "zh": "平移",
        "en": "Scroll",
        "tag": "default"
      },
      "E": {
        "raw": "Ctrl<Key>E",
        "cmd": "leToggleDrdMode()",
        "zh": "DRD切换",
        "en": "DRD Mode",
        "tag": "conflict"
      },
      "F": {
        "raw": "Ctrl<Key>F",
        "cmd": "leSetStopLevelToEditLevel(hiGetCurrentWindow())",
        "zh": "限当前层",
        "en": "Stop=Edit",
        "tag": "conflict"
      },
      "F11": {
        "raw": "Ctrl<Key>F11",
        "cmd": "deToggleToolbars()",
        "zh": "工具栏",
        "en": "Toolbars",
        "tag": "default"
      },
      "G": {
        "raw": "Ctrl<Key>G",
        "cmd": "geZoomToGrid(hiGetCurrentWindow())",
        "zh": "缩至格点",
        "en": "Zoom Grid",
        "tag": "conflict"
      },
      "H": {
        "raw": "Ctrl<Key>H",
        "cmd": "geDSAFreeze(hiGetCurrentWindow()  hiGetPoint(hiGetCurrentWindow()))",
        "zh": "冻结提示",
        "en": "DSA Frz",
        "tag": "default"
      },
      "I": {
        "raw": "Ctrl<Key>I",
        "cmd": "leBalloonCycleThru()",
        "zh": "切悬停项",
        "en": "Bal Cycle",
        "tag": "default"
      },
      "J": {
        "raw": "Ctrl<Key>J",
        "cmd": "leHiFlip()",
        "zh": "翻转",
        "en": "Flip",
        "tag": "default"
      },
      "K": {
        "raw": "Ctrl<Key>K",
        "cmd": "leToggleKeepFirstName()",
        "zh": "保持首名",
        "en": "Keep Name",
        "tag": "default"
      },
      "LEFT": {
        "raw": "Ctrl<Key>Left",
        "cmd": "geScroll(nil \"w\"    t)",
        "zh": "平移",
        "en": "Scroll",
        "tag": "default"
      },
      "N": {
        "raw": "Ctrl<Key>N",
        "cmd": "leSetFormSnapMode(\"L90XFirst\")",
        "zh": "L90X模式",
        "en": "L90X Snap",
        "tag": "conflict"
      },
      "O": {
        "raw": "Ctrl<Key>O",
        "cmd": "geSelectViaPile()",
        "zh": "选叠孔",
        "en": "Via Pile",
        "tag": "default"
      },
      "P": {
        "raw": "Ctrl<Key>P",
        "cmd": "leHiCreatePin()",
        "zh": "Pin",
        "en": "Pin",
        "tag": "conflict"
      },
      "R": {
        "raw": "Ctrl<Key>R",
        "cmd": "hiRedraw()",
        "zh": "重绘",
        "en": "Redraw",
        "tag": "default"
      },
      "R11": {
        "raw": "Ctrl<Key>R11",
        "cmd": "geScroll(nil \"\"    t)",
        "zh": "平移",
        "en": "Scroll",
        "tag": "default"
      },
      "R13": {
        "raw": "Ctrl<Key>R13",
        "cmd": "geScroll(nil \"sw\"    t)",
        "zh": "平移",
        "en": "Scroll",
        "tag": "default"
      },
      "R15": {
        "raw": "Ctrl<Key>R15",
        "cmd": "geScroll(nil \"se\"    t)",
        "zh": "平移",
        "en": "Scroll",
        "tag": "default"
      },
      "R7": {
        "raw": "Ctrl<Key>R7",
        "cmd": "geScroll(nil \"nw\"    t)",
        "zh": "平移",
        "en": "Scroll",
        "tag": "default"
      },
      "R9": {
        "raw": "Ctrl<Key>R9",
        "cmd": "geScroll(nil \"ne\"    t)",
        "zh": "平移",
        "en": "Scroll",
        "tag": "default"
      },
      "RIGHT": {
        "raw": "Ctrl<Key>Right",
        "cmd": "geScroll(nil \"e\"    t)",
        "zh": "平移",
        "en": "Scroll",
        "tag": "default"
      },
      "S": {
        "raw": "Ctrl<Key>S",
        "cmd": "leHiSplit()",
        "zh": "拆分",
        "en": "Split",
        "tag": "conflict"
      },
      "T": {
        "raw": "Ctrl<Key>T",
        "cmd": "leZoomToSelSet()",
        "zh": "缩至选中",
        "en": "Zoom Sel",
        "tag": "conflict"
      },
      "TAB": {
        "raw": "Ctrl<Key>Tab",
        "cmd": "hiLowerWindow(hiGetCurrentWindow())",
        "zh": "窗口置底",
        "en": "Lower Win",
        "tag": "default"
      },
      "UP": {
        "raw": "Ctrl<Key>Up",
        "cmd": "geScroll(nil \"n\"    t)",
        "zh": "平移",
        "en": "Scroll",
        "tag": "default"
      },
      "V": {
        "raw": "Ctrl<Key>V",
        "cmd": "hiFocusToCIW(hiGetCurrentWindow())",
        "zh": "切到CIW",
        "en": "Focus CIW",
        "tag": "conflict"
      },
      "W": {
        "raw": "Ctrl<Key>W",
        "cmd": "leCloseWindow()",
        "zh": "关窗口",
        "en": "Close Win",
        "tag": "default"
      },
      "X": {
        "raw": "Ctrl<Key>X",
        "cmd": "leEIPZoomAbsoluteScale(hiGetCurrentWindow() 0.9)",
        "zh": "EIP适应",
        "en": "EIP Fit",
        "tag": "default"
      },
      "Y": {
        "raw": "Ctrl<Key>Y",
        "cmd": "geCycleSelectNext()",
        "zh": "轮选下层",
        "en": "Cycle Sel",
        "tag": "default"
      },
      "Z": {
        "raw": "Ctrl<Key>Z",
        "cmd": "hiZoomRelativeScale(hiGetCurrentWindow() 2.0)",
        "zh": "放大2×",
        "en": "Zoom +",
        "tag": "conflict"
      },
      "SPACE": {
        "raw": "Ctrl<Key>space",
        "cmd": "(leWECycleSnap)",
        "zh": "切吸附",
        "en": "Cycle Snap",
        "tag": "default"
      }
    },
    "cs": {
      "A": {
        "raw": "Ctrl Shift<Key>A",
        "cmd": "leHiAddWireVia(hiGetCurrentWindow() \"down\")",
        "zh": "下打孔",
        "en": "Via Down",
        "tag": "conflict"
      },
      "D": {
        "raw": "Ctrl Shift<Key>D",
        "cmd": "leHiP2P()",
        "zh": "P2P布线",
        "en": "P2P Route",
        "tag": "default"
      },
      "DOWN": {
        "raw": "Ctrl Shift<Key>Down",
        "cmd": "hiScaleMagnifier(0.80)",
        "zh": "放大镜缩",
        "en": "Mag Scale",
        "tag": "default"
      },
      "E": {
        "raw": "Ctrl Shift<Key>E",
        "cmd": "leHiAddWireVia(hiGetCurrentWindow() \"targetLayers\")",
        "zh": "目标孔",
        "en": "Via Tgt",
        "tag": "default"
      },
      "G": {
        "raw": "Ctrl Shift<Key>G",
        "cmd": "weGatherBusWires(hiGetCurrentWindow())",
        "zh": "聚拢总线",
        "en": "Gather Bus",
        "tag": "default"
      },
      "H": {
        "raw": "Ctrl Shift<Key>H",
        "cmd": "drdCompactSelSet('left)",
        "zh": "左压",
        "en": "Cmp L",
        "tag": "default"
      },
      "J": {
        "raw": "Ctrl Shift<Key>J",
        "cmd": "drdCompactSelSet('right)",
        "zh": "右压",
        "en": "Cmp R",
        "tag": "default"
      },
      "K": {
        "raw": "Ctrl Shift<Key>K",
        "cmd": "leHiClearMeasurementInHier()",
        "zh": "清全层尺",
        "en": "Clr All R",
        "tag": "default"
      },
      "M": {
        "raw": "Ctrl Shift<Key>M",
        "cmd": "leHiIncrementalViolation()",
        "zh": "查违规",
        "en": "Inc Viol",
        "tag": "default"
      },
      "N": {
        "raw": "Ctrl Shift<Key>N",
        "cmd": "drdCompactSelSet('bottom)",
        "zh": "下压",
        "en": "Cmp B",
        "tag": "default"
      },
      "Q": {
        "raw": "Ctrl Shift<Key>Q",
        "cmd": "leHiAddWireVia(hiGetCurrentWindow() \"up\")",
        "zh": "上打孔",
        "en": "Via Up",
        "tag": "default"
      },
      "S": {
        "raw": "Ctrl Shift<Key>S",
        "cmd": "leHiCreateStrandedWire()",
        "zh": "多股线",
        "en": "Stranded",
        "tag": "default"
      },
      "T": {
        "raw": "Ctrl Shift<Key>T",
        "cmd": "drdCompactSelSet('target)",
        "zh": "压至目标",
        "en": "Cmp Tgt",
        "tag": "default"
      },
      "U": {
        "raw": "Ctrl Shift<Key>U",
        "cmd": "drdCompactSelSet('top)",
        "zh": "上压",
        "en": "Cmp T",
        "tag": "default"
      },
      "UP": {
        "raw": "Ctrl Shift<Key>Up",
        "cmd": "hiScaleMagnifier(1.25)",
        "zh": "放大镜缩",
        "en": "Mag Scale",
        "tag": "default"
      },
      "W": {
        "raw": "Ctrl Shift<Key>W",
        "cmd": "_weHiInteractiveRouting()",
        "zh": "交互走线",
        "en": "Wire Route",
        "tag": "default"
      },
      "X": {
        "raw": "Ctrl Shift<Key>X",
        "cmd": "leHiCreateBus()",
        "zh": "总线Bus",
        "en": "Bus",
        "tag": "default"
      },
      "Z": {
        "raw": "Ctrl Shift<Key>Z",
        "cmd": "leWECycleControlWire()",
        "zh": "切控制线",
        "en": "Cycle Wire",
        "tag": "conflict"
      },
      "SPACE": {
        "raw": "Ctrl Shift<Key>space",
        "cmd": "(leWENoSnap)",
        "zh": "禁吸附",
        "en": "No Snap",
        "tag": "default"
      }
    }
  },
  "Schematics": {
    "none": {
      "#": {
        "raw": "<Key>#",
        "cmd": "hiToggleAnchorMagnifier()",
        "zh": "锚放大镜",
        "en": "AnchorMag",
        "tag": "conflict"
      },
      "'": {
        "raw": "<Key>'",
        "cmd": "hiUpdateMagOptions()",
        "zh": "放大镜设",
        "en": "Mag Opt",
        "tag": "default"
      },
      ".": {
        "raw": "<Key>.",
        "cmd": "hiToggleMagnifier()",
        "zh": "放大镜",
        "en": "Magnifier",
        "tag": "conflict"
      },
      "0": {
        "raw": "<Key>0",
        "cmd": "geDeleteAllProbe(getCurrentWindow() t)",
        "zh": "清探针",
        "en": "Clr Probe",
        "tag": "conflict"
      },
      "5": {
        "raw": "<Key>5",
        "cmd": "schHiRouteFlightLine()",
        "zh": "连飞线",
        "en": "Route Fly",
        "tag": "conflict"
      },
      "8": {
        "raw": "<Key>8",
        "cmd": "schHiHiliteLabel(\"instance\" \"on\")",
        "zh": "高亮Label",
        "en": "Hi Label",
        "tag": "conflict"
      },
      "9": {
        "raw": "<Key>9",
        "cmd": "geEnterAddNetProbe()",
        "zh": "加探针",
        "en": "Net Probe",
        "tag": "conflict"
      },
      "=": {
        "raw": "<Key>=",
        "cmd": "schHiOpenSymbolOrSchematicView(geGetEditCellView() hiGetCurrentWindow())",
        "zh": "原理图↔符",
        "en": "Sch↔Sym",
        "tag": "default"
      },
      "A": {
        "raw": "<Key>A",
        "cmd": "geSingleSelectPoint()",
        "zh": "点选",
        "en": "Sel Pt",
        "tag": "conflict"
      },
      "B": {
        "raw": "<Key>B",
        "cmd": "schHiCreateBlockInst()",
        "zh": "放模块",
        "en": "Block Inst",
        "tag": "conflict"
      },
      "BACKSPACE": {
        "raw": "<Key>BackSpace",
        "cmd": "schHiDelete()",
        "zh": "删除",
        "en": "Delete",
        "tag": "conflict"
      },
      "C": {
        "raw": "<Key>C",
        "cmd": "schHiCopy()",
        "zh": "复制",
        "en": "Copy",
        "tag": "conflict"
      },
      "D": {
        "raw": "<Key>D",
        "cmd": "geSubSelectPoint()",
        "zh": "点取消",
        "en": "Desel Pt",
        "tag": "conflict"
      },
      "DELETE": {
        "raw": "<Key>Delete",
        "cmd": "schHiDelete()",
        "zh": "删除",
        "en": "Delete",
        "tag": "conflict"
      },
      "DOWN": {
        "raw": "<Key>Down",
        "cmd": "geScroll(nil \"s\" nil)",
        "zh": "平移",
        "en": "Scroll",
        "tag": "default"
      },
      "E": {
        "raw": "<Key>E",
        "cmd": "schHiDescendRead()",
        "zh": "只读下钻",
        "en": "Descend R",
        "tag": "conflict"
      },
      "F": {
        "raw": "<Key>F",
        "cmd": "schZoomFit(1.0 0.9)",
        "zh": "全图适应",
        "en": "Zoom Fit",
        "tag": "conflict"
      },
      "F1": {
        "raw": "<Key>F1",
        "cmd": "hiHelp('window deGetAppInfo(deGetEditViewType(hiGetCurrentWindow()))->appName)",
        "zh": "帮助",
        "en": "Help",
        "tag": "default"
      },
      "F11": {
        "raw": "<Key>F11",
        "cmd": "deToggleAssistants()",
        "zh": "侧边助手",
        "en": "Assistants",
        "tag": "conflict"
      },
      "F4": {
        "raw": "<Key>F4",
        "cmd": "geTogglePartialSelect()",
        "zh": "全/半选",
        "en": "Part Sel",
        "tag": "default"
      },
      "F6": {
        "raw": "<Key>F6",
        "cmd": "hiRedraw()",
        "zh": "重绘",
        "en": "Redraw",
        "tag": "conflict"
      },
      "G": {
        "raw": "<Key>G",
        "cmd": "schHiFindMarker()",
        "zh": "查标记",
        "en": "Find Mrk",
        "tag": "conflict"
      },
      "H": {
        "raw": "<Key>H",
        "cmd": "schHiHiliteLabel(\"wire\" \"on\")",
        "zh": "高亮Label",
        "en": "Hi Label",
        "tag": "conflict"
      },
      "I": {
        "raw": "<Key>I",
        "cmd": "schHiCreateInst()",
        "zh": "放器件",
        "en": "Instance",
        "tag": "conflict"
      },
      "L": {
        "raw": "<Key>L",
        "cmd": "schHiCreateWireLabel()",
        "zh": "线Label",
        "en": "Wire Lbl",
        "tag": "conflict"
      },
      "LEFT": {
        "raw": "<Key>Left",
        "cmd": "geScroll(nil \"w\" nil)",
        "zh": "平移",
        "en": "Scroll",
        "tag": "default"
      },
      "M": {
        "raw": "<Key>M",
        "cmd": "schHiStretch()",
        "zh": "带线拉伸",
        "en": "Stretch",
        "tag": "conflict"
      },
      "N": {
        "raw": "<Key>N",
        "cmd": "schHiCreateNoteShape()",
        "zh": "注释图形",
        "en": "Note Shape",
        "tag": "conflict"
      },
      "O": {
        "raw": "<Key>O",
        "cmd": "schHiDisplayOptions()",
        "zh": "显示选项",
        "en": "Disp Opt",
        "tag": "conflict"
      },
      "P": {
        "raw": "<Key>P",
        "cmd": "schHiCreatePin()",
        "zh": "建Pin",
        "en": "Pin",
        "tag": "conflict"
      },
      "Q": {
        "raw": "<Key>Q",
        "cmd": "schHiObjectProperty()",
        "zh": "对象属性",
        "en": "Obj Prop",
        "tag": "conflict"
      },
      "R": {
        "raw": "<Key>R",
        "cmd": "schHiRotate(t)",
        "zh": "旋转",
        "en": "Rotate",
        "tag": "conflict"
      },
      "RIGHT": {
        "raw": "<Key>Right",
        "cmd": "geScroll(nil \"e\" nil)",
        "zh": "平移",
        "en": "Scroll",
        "tag": "default"
      },
      "T": {
        "raw": "<Key>T",
        "cmd": "schHiEditText()",
        "zh": "改文字",
        "en": "Edit Text",
        "tag": "conflict"
      },
      "U": {
        "raw": "<Key>U",
        "cmd": "hiUndo()",
        "zh": "撤销",
        "en": "Undo",
        "tag": "default"
      },
      "UP": {
        "raw": "<Key>Up",
        "cmd": "geScroll(nil \"n\" nil)",
        "zh": "平移",
        "en": "Scroll",
        "tag": "default"
      },
      "V": {
        "raw": "<Key>V",
        "cmd": "hiVectorPan()",
        "zh": "向量平移",
        "en": "Vec Pan",
        "tag": "conflict"
      },
      "W": {
        "raw": "<Key>W",
        "cmd": "schHiCreateWire(0.0)",
        "zh": "画导线",
        "en": "Wire",
        "tag": "conflict"
      },
      "X": {
        "raw": "<Key>X",
        "cmd": "schHiCheck(\"run\")",
        "zh": "检查",
        "en": "Check",
        "tag": "conflict"
      },
      "Z": {
        "raw": "<Key>Z",
        "cmd": "hiZoomIn()",
        "zh": "框选放大",
        "en": "Zoom In",
        "tag": "default"
      },
      "[": {
        "raw": "<Key>[",
        "cmd": "hiZoomRelativeScale(getCurrentWindow() 0.8)",
        "zh": "缩小0.5×",
        "en": "Zoom -",
        "tag": "conflict"
      },
      "]": {
        "raw": "<Key>]",
        "cmd": "hiZoomRelativeScale(getCurrentWindow() 1.25)",
        "zh": "放大2×",
        "en": "Zoom +",
        "tag": "conflict"
      },
      "SPACE": {
        "raw": "<Key>space",
        "cmd": "schHiCreateWireStubs()",
        "zh": "引线桩",
        "en": "Wire Stub",
        "tag": "conflict"
      }
    },
    "shift": {
      "8": {
        "raw": "Shift<Key>8",
        "cmd": "schHiHiliteLabel(\"instance\" \"off\")",
        "zh": "高亮Label",
        "en": "Hi Label",
        "tag": "default"
      },
      "A": {
        "raw": "Shift<Key>A",
        "cmd": "schSingleSelectBox()",
        "zh": "框选",
        "en": "Sel Box",
        "tag": "conflict"
      },
      "B": {
        "raw": "Shift<Key>B",
        "cmd": "annPinCurrentInfoBalloon(hiGetCurrentWindow())",
        "zh": "annPinCurren",
        "en": "annPinCurrentI",
        "tag": "conflict"
      },
      "D": {
        "raw": "Shift<Key>D",
        "cmd": "schSubSelectBox()",
        "zh": "框取消",
        "en": "Desel Box",
        "tag": "conflict"
      },
      "DELETE": {
        "raw": "Shift<Key>Delete",
        "cmd": "schHiIgnore()",
        "zh": "忽略器件",
        "en": "Ignore",
        "tag": "default"
      },
      "E": {
        "raw": "Shift<Key>E",
        "cmd": "schHiDescendEdit()",
        "zh": "编辑下钻",
        "en": "Descend E",
        "tag": "conflict"
      },
      "F": {
        "raw": "Shift<Key>F",
        "cmd": "hiZoomAbsoluteScale(getCurrentWindow() 0.9)",
        "zh": "全图适应",
        "en": "Zoom Fit",
        "tag": "conflict"
      },
      "F11": {
        "raw": "Shift<Key>F11",
        "cmd": "deToggleAssistants() deToggleToolbars()",
        "zh": "侧边助手",
        "en": "Assistants",
        "tag": "conflict"
      },
      "F4": {
        "raw": "Shift<Key>F4",
        "cmd": "geToggleAreaSelectOption()",
        "zh": "框选模式",
        "en": "Area Opt",
        "tag": "default"
      },
      "G": {
        "raw": "Shift<Key>G",
        "cmd": "schHiFindMarker()",
        "zh": "查标记",
        "en": "Find Mrk",
        "tag": "conflict"
      },
      "H": {
        "raw": "Shift<Key>H",
        "cmd": "schHiHiliteLabel(\"wire\" \"off\")",
        "zh": "高亮Label",
        "en": "Hi Label",
        "tag": "default"
      },
      "L": {
        "raw": "Shift<Key>L",
        "cmd": "schHiCreateNoteLabel()",
        "zh": "注Label",
        "en": "Note Lbl",
        "tag": "default"
      },
      "M": {
        "raw": "Shift<Key>M",
        "cmd": "schHiMove()",
        "zh": "断开移动",
        "en": "Move",
        "tag": "conflict"
      },
      "N": {
        "raw": "Shift<Key>N",
        "cmd": "schHiCreateNoteLabel()",
        "zh": "注Label",
        "en": "Note Lbl",
        "tag": "conflict"
      },
      "O": {
        "raw": "Shift<Key>O",
        "cmd": "schHiEditorOptions()",
        "zh": "编辑选项",
        "en": "Edit Opt",
        "tag": "conflict"
      },
      "Q": {
        "raw": "Shift<Key>Q",
        "cmd": "schHiCellViewProperty()",
        "zh": "单元属性",
        "en": "CV Prop",
        "tag": "conflict"
      },
      "S": {
        "raw": "Shift<Key>S",
        "cmd": "_schHiSave()",
        "zh": "保存",
        "en": "Save",
        "tag": "conflict"
      },
      "T": {
        "raw": "Shift<Key>T",
        "cmd": "schHiTree()",
        "zh": "层次树",
        "en": "Hier Tree",
        "tag": "conflict"
      },
      "U": {
        "raw": "Shift<Key>U",
        "cmd": "hiRedo()",
        "zh": "重做",
        "en": "Redo",
        "tag": "default"
      },
      "V": {
        "raw": "Shift<Key>V",
        "cmd": "_deToggleAssistant(\"World View\")",
        "zh": "_deToggleAss",
        "en": "_deToggleAssis",
        "tag": "conflict"
      },
      "W": {
        "raw": "Shift<Key>W",
        "cmd": "schHiCreateWire(schGetEnv(\"defWideWireWidth\"))",
        "zh": "画导线",
        "en": "Wire",
        "tag": "conflict"
      },
      "X": {
        "raw": "Shift<Key>X",
        "cmd": "schHiCheckAndSave()",
        "zh": "查并存",
        "en": "Chk&Save",
        "tag": "conflict"
      },
      "Z": {
        "raw": "Shift<Key>Z",
        "cmd": "hiPrevWinView(hiGetCurrentWindow())",
        "zh": "上个视图",
        "en": "Prev View",
        "tag": "conflict"
      }
    },
    "ctrl": {
      "A": {
        "raw": "Ctrl<Key>A",
        "cmd": "schSelectAllFig()",
        "zh": "全选",
        "en": "Sel All",
        "tag": "conflict"
      },
      "B": {
        "raw": "Ctrl<Key>B",
        "cmd": "annToggleInfoBalloonVisibilityStatus()",
        "zh": "annToggleInf",
        "en": "annToggleInfoB",
        "tag": "conflict"
      },
      "C": {
        "raw": "Ctrl<Key>C",
        "cmd": "mgc_rve_end_enter_function_binding(\"Schematics\")",
        "zh": "结束RVE",
        "en": "End RVE",
        "tag": "default"
      },
      "D": {
        "raw": "Ctrl<Key>D",
        "cmd": "schDeselectAllFig()",
        "zh": "全取消",
        "en": "Desel All",
        "tag": "conflict"
      },
      "E": {
        "raw": "Ctrl<Key>E",
        "cmd": "schHiReturn()",
        "zh": "返回上层",
        "en": "Return",
        "tag": "conflict"
      },
      "F": {
        "raw": "Ctrl<Key>F",
        "cmd": "schSetSelectOptions()",
        "zh": "选择选项",
        "en": "Sel Opt",
        "tag": "conflict"
      },
      "F11": {
        "raw": "Ctrl<Key>F11",
        "cmd": "deToggleToolbars()",
        "zh": "工具栏",
        "en": "Toolbars",
        "tag": "default"
      },
      "G": {
        "raw": "Ctrl<Key>G",
        "cmd": "geHiDeleteMarker()",
        "zh": "删标记",
        "en": "Del Mrk",
        "tag": "conflict"
      },
      "S": {
        "raw": "Ctrl<Key>S",
        "cmd": "_schHiSaveAs()",
        "zh": "另存为",
        "en": "Save As",
        "tag": "conflict"
      },
      "T": {
        "raw": "Ctrl<Key>T",
        "cmd": "schHiZoomToSelSet()",
        "zh": "缩至选中",
        "en": "Zoom Sel",
        "tag": "conflict"
      },
      "TAB": {
        "raw": "Ctrl<Key>Tab",
        "cmd": "hiLowerWindow(hiGetCurrentWindow())",
        "zh": "窗口置底",
        "en": "Lower Win",
        "tag": "default"
      },
      "V": {
        "raw": "Ctrl<Key>V",
        "cmd": "hiFocusToCIW(hiGetCurrentWindow())",
        "zh": "切到CIW",
        "en": "Focus CIW",
        "tag": "conflict"
      },
      "Z": {
        "raw": "Ctrl<Key>Z",
        "cmd": "hiZoomOut()",
        "zh": "hiZoomOut()",
        "en": "hiZoomOut()",
        "tag": "conflict"
      }
    },
    "cs": {
      "A": {
        "raw": "Ctrl Shift<Key>A",
        "cmd": "geSelectByLine()",
        "zh": "线选",
        "en": "Sel Line",
        "tag": "conflict"
      },
      "DOWN": {
        "raw": "Ctrl Shift<Key>Down",
        "cmd": "hiScaleMagnifier(0.80)",
        "zh": "放大镜缩",
        "en": "Mag Scale",
        "tag": "default"
      },
      "UP": {
        "raw": "Ctrl Shift<Key>Up",
        "cmd": "hiScaleMagnifier(1.25)",
        "zh": "放大镜缩",
        "en": "Mag Scale",
        "tag": "default"
      },
      "Z": {
        "raw": "Ctrl Shift<Key>Z",
        "cmd": "hiNextWinView(hiGetCurrentWindow())",
        "zh": "下个视图",
        "en": "Next View",
        "tag": "conflict"
      }
    }
  },
  "Symbol": {
    "none": {
      "#": {
        "raw": "<Key>#",
        "cmd": "hiToggleAnchorMagnifier()",
        "zh": "锚放大镜",
        "en": "AnchorMag",
        "tag": "default"
      },
      "'": {
        "raw": "<Key>'",
        "cmd": "hiUpdateMagOptions()",
        "zh": "放大镜设",
        "en": "Mag Opt",
        "tag": "default"
      },
      ".": {
        "raw": "<Key>.",
        "cmd": "hiToggleMagnifier()",
        "zh": "放大镜",
        "en": "Magnifier",
        "tag": "default"
      },
      "9": {
        "raw": "<Key>9",
        "cmd": "geEnterAddNetProbe()",
        "zh": "加探针",
        "en": "Net Probe",
        "tag": "default"
      },
      "=": {
        "raw": "<Key>=",
        "cmd": "schHiOpenSymbolOrSchematicView(geGetEditCellView() hiGetCurrentWindow())",
        "zh": "原理图↔符",
        "en": "Sch↔Sym",
        "tag": "default"
      },
      "A": {
        "raw": "<Key>A",
        "cmd": "geSingleSelectPoint()",
        "zh": "点选",
        "en": "Sel Pt",
        "tag": "default"
      },
      "BACKSPACE": {
        "raw": "<Key>BackSpace",
        "cmd": "schHiDelete()",
        "zh": "删除",
        "en": "Delete",
        "tag": "default"
      },
      "C": {
        "raw": "<Key>C",
        "cmd": "schHiCopy()",
        "zh": "复制",
        "en": "Copy",
        "tag": "default"
      },
      "D": {
        "raw": "<Key>D",
        "cmd": "geSubSelectPoint()",
        "zh": "点取消",
        "en": "Desel Pt",
        "tag": "default"
      },
      "DELETE": {
        "raw": "<Key>Delete",
        "cmd": "schHiDelete()",
        "zh": "删除",
        "en": "Delete",
        "tag": "default"
      },
      "DOWN": {
        "raw": "<Key>Down",
        "cmd": "geScroll(nil \"s\" nil)",
        "zh": "平移",
        "en": "Scroll",
        "tag": "default"
      },
      "F": {
        "raw": "<Key>F",
        "cmd": "schZoomFit(1.0 0.9)",
        "zh": "全图适应",
        "en": "Zoom Fit",
        "tag": "default"
      },
      "F1": {
        "raw": "<Key>F1",
        "cmd": "hiHelp('window deGetAppInfo(deGetEditViewType(hiGetCurrentWindow()))->appName)",
        "zh": "帮助",
        "en": "Help",
        "tag": "default"
      },
      "F11": {
        "raw": "<Key>F11",
        "cmd": "deToggleAssistants()",
        "zh": "侧边助手",
        "en": "Assistants",
        "tag": "default"
      },
      "F4": {
        "raw": "<Key>F4",
        "cmd": "geTogglePartialSelect()",
        "zh": "全/半选",
        "en": "Part Sel",
        "tag": "default"
      },
      "F6": {
        "raw": "<Key>F6",
        "cmd": "hiRedraw()",
        "zh": "重绘",
        "en": "Redraw",
        "tag": "default"
      },
      "G": {
        "raw": "<Key>G",
        "cmd": "schHiFindMarker()",
        "zh": "查标记",
        "en": "Find Mrk",
        "tag": "default"
      },
      "L": {
        "raw": "<Key>L",
        "cmd": "schHiCreateSymbolLabel()",
        "zh": "符号Label",
        "en": "Sym Lbl",
        "tag": "default"
      },
      "LEFT": {
        "raw": "<Key>Left",
        "cmd": "geScroll(nil \"w\" nil)",
        "zh": "平移",
        "en": "Scroll",
        "tag": "default"
      },
      "M": {
        "raw": "<Key>M",
        "cmd": "schHiSymStretch()",
        "zh": "符号拉伸",
        "en": "Sym Str",
        "tag": "default"
      },
      "N": {
        "raw": "<Key>N",
        "cmd": "schHiCreateNoteShape()",
        "zh": "注释图形",
        "en": "Note Shape",
        "tag": "default"
      },
      "O": {
        "raw": "<Key>O",
        "cmd": "schHiDisplayOptions()",
        "zh": "显示选项",
        "en": "Disp Opt",
        "tag": "default"
      },
      "P": {
        "raw": "<Key>P",
        "cmd": "schHiCreateSymbolPin()",
        "zh": "符号Pin",
        "en": "Sym Pin",
        "tag": "default"
      },
      "Q": {
        "raw": "<Key>Q",
        "cmd": "schHiObjectProperty()",
        "zh": "对象属性",
        "en": "Obj Prop",
        "tag": "default"
      },
      "R": {
        "raw": "<Key>R",
        "cmd": "schHiRotate(t)",
        "zh": "旋转",
        "en": "Rotate",
        "tag": "default"
      },
      "RIGHT": {
        "raw": "<Key>Right",
        "cmd": "geScroll(nil \"e\" nil)",
        "zh": "平移",
        "en": "Scroll",
        "tag": "default"
      },
      "T": {
        "raw": "<Key>T",
        "cmd": "schHiEditText()",
        "zh": "改文字",
        "en": "Edit Text",
        "tag": "default"
      },
      "U": {
        "raw": "<Key>U",
        "cmd": "hiUndo()",
        "zh": "撤销",
        "en": "Undo",
        "tag": "default"
      },
      "UP": {
        "raw": "<Key>Up",
        "cmd": "geScroll(nil \"n\" nil)",
        "zh": "平移",
        "en": "Scroll",
        "tag": "default"
      },
      "V": {
        "raw": "<Key>V",
        "cmd": "hiVectorPan()",
        "zh": "向量平移",
        "en": "Vec Pan",
        "tag": "default"
      },
      "X": {
        "raw": "<Key>X",
        "cmd": "schHiVIC()",
        "zh": "VIC检查",
        "en": "VIC",
        "tag": "default"
      },
      "Z": {
        "raw": "<Key>Z",
        "cmd": "hiZoomIn()",
        "zh": "框选放大",
        "en": "Zoom In",
        "tag": "default"
      },
      "[": {
        "raw": "<Key>[",
        "cmd": "hiZoomRelativeScale(getCurrentWindow() 0.8)",
        "zh": "缩小0.5×",
        "en": "Zoom -",
        "tag": "default"
      },
      "]": {
        "raw": "<Key>]",
        "cmd": "hiZoomRelativeScale(getCurrentWindow() 1.25)",
        "zh": "放大2×",
        "en": "Zoom +",
        "tag": "default"
      }
    },
    "shift": {
      "A": {
        "raw": "Shift<Key>A",
        "cmd": "schSingleSelectBox()",
        "zh": "框选",
        "en": "Sel Box",
        "tag": "default"
      },
      "D": {
        "raw": "Shift<Key>D",
        "cmd": "schSubSelectBox()",
        "zh": "框取消",
        "en": "Desel Box",
        "tag": "default"
      },
      "F": {
        "raw": "Shift<Key>F",
        "cmd": "hiZoomAbsoluteScale(getCurrentWindow() 0.9)",
        "zh": "全图适应",
        "en": "Zoom Fit",
        "tag": "default"
      },
      "F11": {
        "raw": "Shift<Key>F11",
        "cmd": "deToggleAssistants() deToggleToolbars()",
        "zh": "侧边助手",
        "en": "Assistants",
        "tag": "default"
      },
      "F4": {
        "raw": "Shift<Key>F4",
        "cmd": "geToggleAreaSelectOption()",
        "zh": "框选模式",
        "en": "Area Opt",
        "tag": "default"
      },
      "G": {
        "raw": "Shift<Key>G",
        "cmd": "schHiFindMarker()",
        "zh": "查标记",
        "en": "Find Mrk",
        "tag": "default"
      },
      "L": {
        "raw": "Shift<Key>L",
        "cmd": "schHiCreateNoteLabel()",
        "zh": "注Label",
        "en": "Note Lbl",
        "tag": "default"
      },
      "M": {
        "raw": "Shift<Key>M",
        "cmd": "schHiMove()",
        "zh": "断开移动",
        "en": "Move",
        "tag": "default"
      },
      "N": {
        "raw": "Shift<Key>N",
        "cmd": "schHiCreateNoteLabel()",
        "zh": "注Label",
        "en": "Note Lbl",
        "tag": "default"
      },
      "O": {
        "raw": "Shift<Key>O",
        "cmd": "schHiEditorOptions()",
        "zh": "编辑选项",
        "en": "Edit Opt",
        "tag": "default"
      },
      "Q": {
        "raw": "Shift<Key>Q",
        "cmd": "schHiCellViewProperty()",
        "zh": "单元属性",
        "en": "CV Prop",
        "tag": "default"
      },
      "S": {
        "raw": "Shift<Key>S",
        "cmd": "_schHiSave()",
        "zh": "保存",
        "en": "Save",
        "tag": "custom"
      },
      "U": {
        "raw": "Shift<Key>U",
        "cmd": "hiRedo()",
        "zh": "重做",
        "en": "Redo",
        "tag": "default"
      },
      "V": {
        "raw": "Shift<Key>V",
        "cmd": "_deToggleAssistant(\"World View\")",
        "zh": "_deToggleAss",
        "en": "_deToggleAssis",
        "tag": "default"
      },
      "X": {
        "raw": "Shift<Key>X",
        "cmd": "schHiVICAndSave()",
        "zh": "VIC并存",
        "en": "VIC&Save",
        "tag": "default"
      },
      "Z": {
        "raw": "Shift<Key>Z",
        "cmd": "hiPrevWinView(hiGetCurrentWindow())",
        "zh": "上个视图",
        "en": "Prev View",
        "tag": "default"
      }
    },
    "ctrl": {
      "A": {
        "raw": "Ctrl<Key>A",
        "cmd": "schSelectAllFig()",
        "zh": "全选",
        "en": "Sel All",
        "tag": "default"
      },
      "D": {
        "raw": "Ctrl<Key>D",
        "cmd": "schDeselectAllFig()",
        "zh": "全取消",
        "en": "Desel All",
        "tag": "default"
      },
      "E": {
        "raw": "Ctrl<Key>E",
        "cmd": "schHiReturn()",
        "zh": "返回上层",
        "en": "Return",
        "tag": "default"
      },
      "F": {
        "raw": "Ctrl<Key>F",
        "cmd": "schSetSelectOptions()",
        "zh": "选择选项",
        "en": "Sel Opt",
        "tag": "default"
      },
      "F11": {
        "raw": "Ctrl<Key>F11",
        "cmd": "deToggleToolbars()",
        "zh": "工具栏",
        "en": "Toolbars",
        "tag": "default"
      },
      "G": {
        "raw": "Ctrl<Key>G",
        "cmd": "geHiDeleteMarker()",
        "zh": "删标记",
        "en": "Del Mrk",
        "tag": "default"
      },
      "S": {
        "raw": "Ctrl<Key>S",
        "cmd": "_schHiSaveAs()",
        "zh": "另存为",
        "en": "Save As",
        "tag": "default"
      },
      "T": {
        "raw": "Ctrl<Key>T",
        "cmd": "schHiZoomToSelSet()",
        "zh": "缩至选中",
        "en": "Zoom Sel",
        "tag": "default"
      },
      "TAB": {
        "raw": "Ctrl<Key>Tab",
        "cmd": "hiLowerWindow(hiGetCurrentWindow())",
        "zh": "窗口置底",
        "en": "Lower Win",
        "tag": "default"
      },
      "V": {
        "raw": "Ctrl<Key>V",
        "cmd": "hiFocusToCIW(hiGetCurrentWindow())",
        "zh": "切到CIW",
        "en": "Focus CIW",
        "tag": "default"
      },
      "Z": {
        "raw": "Ctrl<Key>Z",
        "cmd": "hiZoomOut()",
        "zh": "hiZoomOut()",
        "en": "hiZoomOut()",
        "tag": "default"
      }
    },
    "cs": {
      "DOWN": {
        "raw": "Ctrl Shift<Key>Down",
        "cmd": "_schScaleMagnifier(0.80)",
        "zh": "_schScaleMag",
        "en": "_schScaleMagni",
        "tag": "default"
      },
      "UP": {
        "raw": "Ctrl Shift<Key>Up",
        "cmd": "_schScaleMagnifier(1.25)",
        "zh": "_schScaleMag",
        "en": "_schScaleMagni",
        "tag": "default"
      },
      "Z": {
        "raw": "Ctrl Shift<Key>Z",
        "cmd": "hiNextWinView(hiGetCurrentWindow())",
        "zh": "下个视图",
        "en": "Next View",
        "tag": "default"
      }
    }
  },
  "Palette": {
    "none": {
      "1": {
        "raw": "<Key>1",
        "cmd": "pteSetLSActive(?layerSets pteGetLSAtPosition(0) ?turnOnVis t ?turnOnSel t ?turnOffAllVis t ?turnOffAllSel t ?deactivateOthers t)",
        "zh": "切图层集",
        "en": "LayerSet",
        "tag": "conflict"
      },
      "2": {
        "raw": "<Key>2",
        "cmd": "pteSetLSActive(?layerSets pteGetLSAtPosition(1) ?turnOnVis t ?turnOnSel t ?turnOffAllVis t ?turnOffAllSel t ?deactivateOthers t)",
        "zh": "切图层集",
        "en": "LayerSet",
        "tag": "conflict"
      },
      "3": {
        "raw": "<Key>3",
        "cmd": "pteSetLSActive(?layerSets pteGetLSAtPosition(2) ?turnOnVis t ?turnOnSel t ?turnOffAllVis t ?turnOffAllSel t ?deactivateOthers t)",
        "zh": "切图层集",
        "en": "LayerSet",
        "tag": "conflict"
      },
      "4": {
        "raw": "<Key>4",
        "cmd": "pteSetLSActive(?layerSets pteGetLSAtPosition(3) ?turnOnVis t ?turnOnSel t ?turnOffAllVis t ?turnOffAllSel t ?deactivateOthers t)",
        "zh": "切图层集",
        "en": "LayerSet",
        "tag": "conflict"
      },
      "5": {
        "raw": "<Key>5",
        "cmd": "pteSetLSActive(?layerSets pteGetLSAtPosition(4) ?turnOnVis t ?turnOnSel t ?turnOffAllVis t ?turnOffAllSel t ?deactivateOthers t)",
        "zh": "切图层集",
        "en": "LayerSet",
        "tag": "conflict"
      },
      "6": {
        "raw": "<Key>6",
        "cmd": "pteSetLSActive(?layerSets pteGetLSAtPosition(5) ?turnOnVis t ?turnOnSel t ?turnOffAllVis t ?turnOffAllSel t ?deactivateOthers t)",
        "zh": "切图层集",
        "en": "LayerSet",
        "tag": "conflict"
      },
      "7": {
        "raw": "<Key>7",
        "cmd": "pteSetLSActive(?layerSets pteGetLSAtPosition(6) ?turnOnVis t ?turnOnSel t ?turnOffAllVis t ?turnOffAllSel t ?deactivateOthers t)",
        "zh": "切图层集",
        "en": "LayerSet",
        "tag": "conflict"
      },
      "8": {
        "raw": "<Key>8",
        "cmd": "pteSetLSActive(?layerSets pteGetLSAtPosition(7) ?turnOnVis t ?turnOnSel t ?turnOffAllVis t ?turnOffAllSel t ?deactivateOthers t)",
        "zh": "切图层集",
        "en": "LayerSet",
        "tag": "conflict"
      },
      "9": {
        "raw": "<Key>9",
        "cmd": "pteSetLSActive(?layerSets pteGetLSAtPosition(8) ?turnOnVis t ?turnOnSel t ?turnOffAllVis t ?turnOffAllSel t ?deactivateOthers t)",
        "zh": "切图层集",
        "en": "LayerSet",
        "tag": "conflict"
      },
      "<": {
        "raw": "<Key><",
        "cmd": "pteCollapseAll()",
        "zh": "全部折叠",
        "en": "Collapse",
        "tag": "default"
      },
      ">": {
        "raw": "<Key>>",
        "cmd": "pteExpandAll()",
        "zh": "全部展开",
        "en": "Expand",
        "tag": "default"
      },
      "B": {
        "raw": "<Key>B",
        "cmd": "pteSetBindkeys()",
        "zh": "键位设置",
        "en": "Bindkeys",
        "tag": "conflict"
      },
      "D": {
        "raw": "<Key>D",
        "cmd": "pteDiscardLayerSetEdition()",
        "zh": "放弃编辑",
        "en": "Discard",
        "tag": "conflict"
      },
      "F10": {
        "raw": "<Key>F10",
        "cmd": "pteContextMenu()",
        "zh": "右键菜单",
        "en": "Ctx Menu",
        "tag": "default"
      },
      "F11": {
        "raw": "<Key>F11",
        "cmd": "pteToggleToolbars()",
        "zh": "工具栏",
        "en": "Toolbars",
        "tag": "conflict"
      },
      "F12": {
        "raw": "<Key>F12",
        "cmd": "pteToggleAllTools()",
        "zh": "全部工具",
        "en": "All Tools",
        "tag": "default"
      },
      "L": {
        "raw": "<Key>L",
        "cmd": "pteToggleLayerSetValidityEdition()",
        "zh": "改有效性",
        "en": "Valid LS",
        "tag": "conflict"
      },
      "M": {
        "raw": "<Key>M",
        "cmd": "pteToggleLayerSetEdition()",
        "zh": "编辑集合",
        "en": "Edit LS",
        "tag": "conflict"
      },
      "N": {
        "raw": "<Key>N",
        "cmd": "pteSetLSActive(?layerSets pteGetNextLayerSets() ?turnOnVis t ?turnOnSel t ?turnOffAllVis t ?turnOffAllSel t ?deactivateOthers t)",
        "zh": "切图层集",
        "en": "LayerSet",
        "tag": "conflict"
      },
      "O": {
        "raw": "<Key>O",
        "cmd": "pteOpenForm(\"Options\")",
        "zh": "打开面板",
        "en": "Open Form",
        "tag": "conflict"
      },
      "P": {
        "raw": "<Key>P",
        "cmd": "pteSetLSActive(?layerSets pteGetPrevLayerSets() ?turnOnVis t ?turnOnSel t ?turnOffAllVis t ?turnOffAllSel t ?deactivateOthers t)",
        "zh": "切图层集",
        "en": "LayerSet",
        "tag": "conflict"
      },
      "S": {
        "raw": "<Key>S",
        "cmd": "pteToggleAllSelectable()",
        "zh": "全选/禁",
        "en": "All Sel",
        "tag": "conflict"
      },
      "V": {
        "raw": "<Key>V",
        "cmd": "pteToggleAllVisible()",
        "zh": "全显/隐",
        "en": "All Vis",
        "tag": "conflict"
      },
      "W": {
        "raw": "<Key>W",
        "cmd": "pteToggleWindowSynchro()",
        "zh": "窗口同步",
        "en": "Win Sync",
        "tag": "conflict"
      }
    },
    "shift": {
      "A": {
        "raw": "Shift<Key>A",
        "cmd": "pteOpenForm(\"Save As Layer Set\")",
        "zh": "打开面板",
        "en": "Open Form",
        "tag": "conflict"
      },
      "F11": {
        "raw": "Shift<Key>F11",
        "cmd": "pteTogglePanels()",
        "zh": "切换面板",
        "en": "Panels",
        "tag": "conflict"
      },
      "S": {
        "raw": "Shift<Key>S",
        "cmd": "pteSaveLayerSet()",
        "zh": "存图层集",
        "en": "Save LS",
        "tag": "conflict"
      }
    },
    "ctrl": {
      "1": {
        "raw": "Ctrl<Key>1",
        "cmd": "pteToggleLSActive(?layerSet pteGetLSAtPosition(0) ?toggleVis t ?toggleSel t)",
        "zh": "叠图层集",
        "en": "Tog LS",
        "tag": "default"
      },
      "2": {
        "raw": "Ctrl<Key>2",
        "cmd": "pteToggleLSActive(?layerSet pteGetLSAtPosition(1) ?toggleVis t ?toggleSel t)",
        "zh": "叠图层集",
        "en": "Tog LS",
        "tag": "default"
      },
      "3": {
        "raw": "Ctrl<Key>3",
        "cmd": "pteToggleLSActive(?layerSet pteGetLSAtPosition(2) ?toggleVis t ?toggleSel t)",
        "zh": "叠图层集",
        "en": "Tog LS",
        "tag": "default"
      },
      "4": {
        "raw": "Ctrl<Key>4",
        "cmd": "pteToggleLSActive(?layerSet pteGetLSAtPosition(3) ?toggleVis t ?toggleSel t)",
        "zh": "叠图层集",
        "en": "Tog LS",
        "tag": "default"
      },
      "5": {
        "raw": "Ctrl<Key>5",
        "cmd": "pteToggleLSActive(?layerSet pteGetLSAtPosition(4) ?toggleVis t ?toggleSel t)",
        "zh": "叠图层集",
        "en": "Tog LS",
        "tag": "default"
      },
      "6": {
        "raw": "Ctrl<Key>6",
        "cmd": "pteToggleLSActive(?layerSet pteGetLSAtPosition(5) ?toggleVis t ?toggleSel t)",
        "zh": "叠图层集",
        "en": "Tog LS",
        "tag": "default"
      },
      "7": {
        "raw": "Ctrl<Key>7",
        "cmd": "pteToggleLSActive(?layerSet pteGetLSAtPosition(6) ?toggleVis t ?toggleSel t)",
        "zh": "叠图层集",
        "en": "Tog LS",
        "tag": "default"
      },
      "8": {
        "raw": "Ctrl<Key>8",
        "cmd": "pteToggleLSActive(?layerSet pteGetLSAtPosition(7) ?toggleVis t ?toggleSel t)",
        "zh": "叠图层集",
        "en": "Tog LS",
        "tag": "default"
      },
      "9": {
        "raw": "Ctrl<Key>9",
        "cmd": "pteToggleLSActive(?layerSet pteGetLSAtPosition(8) ?toggleVis t ?toggleSel t)",
        "zh": "叠图层集",
        "en": "Tog LS",
        "tag": "default"
      },
      "F": {
        "raw": "Ctrl<Key>F",
        "cmd": "pteSetConfig(\"toggleTool\" \"Search\")",
        "zh": "搜索面板",
        "en": "Search",
        "tag": "conflict"
      },
      "N": {
        "raw": "Ctrl<Key>N",
        "cmd": "pteFindNext()",
        "zh": "下一个",
        "en": "Find Next",
        "tag": "conflict"
      },
      "P": {
        "raw": "Ctrl<Key>P",
        "cmd": "pteFindPrev()",
        "zh": "上一个",
        "en": "Find Prev",
        "tag": "conflict"
      },
      "S": {
        "raw": "Ctrl<Key>S",
        "cmd": "pteTogglePropagateAllSelectable()",
        "zh": "传播可选",
        "en": "Prop Sel",
        "tag": "conflict"
      },
      "V": {
        "raw": "Ctrl<Key>V",
        "cmd": "pteTogglePropagateAllVisible()",
        "zh": "传播显隐",
        "en": "Prop Vis",
        "tag": "conflict"
      }
    },
    "cs": {}
  },
  "vivaGraph": {
    "none": {
      "A": {
        "raw": "<Key>A",
        "cmd": "_ddtExecuteAction(awvGetCurrentWindow()->vivaSession \"aMarker\")",
        "zh": "A 标尺",
        "en": "A Marker",
        "tag": "default"
      },
      "B": {
        "raw": "<Key>B",
        "cmd": "_ddtExecuteAction(awvGetCurrentWindow()->vivaSession \"bMarker\")",
        "zh": "B 标尺",
        "en": "B Marker",
        "tag": "default"
      },
      "C": {
        "raw": "<Key>C",
        "cmd": "_vivaToggleTrackingCursor()",
        "zh": "追踪光标",
        "en": "Track Cur",
        "tag": "default"
      },
      "D": {
        "raw": "<Key>D",
        "cmd": "_ddtExecuteAction(awvGetCurrentWindow()->vivaSession \"addMarkerCreateDelta\")",
        "zh": "差值标",
        "en": "Delta",
        "tag": "default"
      },
      "DOWN": {
        "raw": "<Key>DOWN",
        "cmd": "_ddtExecuteAction(awvGetCurrentWindow()->vivaSession \"panDown\")",
        "zh": "panDown",
        "en": "panDown",
        "tag": "default"
      },
      "DELETE": {
        "raw": "<Key>Delete",
        "cmd": "_ddtExecuteAction(awvGetCurrentWindow()->vivaSession \"deleteObjects\")",
        "zh": "删除",
        "en": "Delete",
        "tag": "default"
      },
      "E": {
        "raw": "<Key>E",
        "cmd": "_vivaDeleteAll()",
        "zh": "删全部",
        "en": "Del All",
        "tag": "default"
      },
      "ESC": {
        "raw": "<Key>Escape",
        "cmd": "_ddtExecuteAction(awvGetCurrentWindow()->vivaSession \"stopPreparedMeasurementSignalListener\")",
        "zh": "stopPrep",
        "en": "stopPrepar",
        "tag": "default"
      },
      "F": {
        "raw": "<Key>F",
        "cmd": "_ddtExecuteAction(awvGetCurrentWindow()->vivaSession \"fitView\")",
        "zh": "全图适应",
        "en": "Fit View",
        "tag": "default"
      },
      "F11": {
        "raw": "<Key>F11",
        "cmd": "deToggleAssistants()",
        "zh": "侧边助手",
        "en": "Assistants",
        "tag": "default"
      },
      "G": {
        "raw": "<Key>G",
        "cmd": "_vivaToggleMinorGrids()",
        "zh": "次网格",
        "en": "Minor Grd",
        "tag": "default"
      },
      "H": {
        "raw": "<Key>H",
        "cmd": "_ddtExecuteAction(awvGetCurrentWindow()->vivaSession \"horizontalMarker\")",
        "zh": "水平标尺",
        "en": "H Marker",
        "tag": "default"
      },
      "LEFT": {
        "raw": "<Key>LEFT",
        "cmd": "_ddtExecuteAction(awvGetCurrentWindow()->vivaSession \"panLeft\")",
        "zh": "panLeft",
        "en": "panLeft",
        "tag": "default"
      },
      "M": {
        "raw": "<Key>M",
        "cmd": "_ddtExecuteAction(awvGetCurrentWindow()->vivaSession \"pointMarker\")",
        "zh": "点标记",
        "en": "Pt Marker",
        "tag": "default"
      },
      "N": {
        "raw": "<Key>N",
        "cmd": "_ddtExecuteAction(awvGetCurrentWindow()->vivaSession \"nextEdge\")",
        "zh": "下个沿",
        "en": "Next Edge",
        "tag": "default"
      },
      "P": {
        "raw": "<Key>P",
        "cmd": "_ddtExecuteAction(awvGetCurrentWindow()->vivaSession \"prevEdge\")",
        "zh": "上个沿",
        "en": "Prev Edge",
        "tag": "default"
      },
      "Q": {
        "raw": "<Key>Q",
        "cmd": "_ddtExecuteAction(awvGetCurrentWindow()->vivaSession \"editAttributes\")",
        "zh": "改属性",
        "en": "Edit Attr",
        "tag": "default"
      },
      "R": {
        "raw": "<Key>R",
        "cmd": "_ddtExecuteAction(awvGetCurrentWindow()->vivaSession \"refPointMarker\")",
        "zh": "参考点标",
        "en": "Ref Marker",
        "tag": "default"
      },
      "RIGHT": {
        "raw": "<Key>RIGHT",
        "cmd": "_ddtExecuteAction(awvGetCurrentWindow()->vivaSession \"panRight\")",
        "zh": "panRight",
        "en": "panRight",
        "tag": "default"
      },
      "T": {
        "raw": "<Key>T",
        "cmd": "_ddtExecuteAction(awvGetCurrentWindow()->vivaSession \"transEdgeMarker\")",
        "zh": "跳变沿标",
        "en": "Edge Mrk",
        "tag": "default"
      },
      "U": {
        "raw": "<Key>U",
        "cmd": "_ddtExecuteAction(awvGetCurrentWindow()->vivaSession \"undo\")",
        "zh": "撤销",
        "en": "Undo",
        "tag": "default"
      },
      "UP": {
        "raw": "<Key>UP",
        "cmd": "_ddtExecuteAction(awvGetCurrentWindow()->vivaSession \"panUp\")",
        "zh": "panUp",
        "en": "panUp",
        "tag": "default"
      },
      "V": {
        "raw": "<Key>V",
        "cmd": "_ddtExecuteAction(awvGetCurrentWindow()->vivaSession \"verticalMarker\")",
        "zh": "垂直标尺",
        "en": "V Marker",
        "tag": "default"
      },
      "X": {
        "raw": "<Key>X",
        "cmd": "_ddtExecuteAction(awvGetCurrentWindow()->vivaSession \"zoomModeX\")",
        "zh": "X缩放",
        "en": "Zoom X",
        "tag": "default"
      },
      "Y": {
        "raw": "<Key>Y",
        "cmd": "_ddtExecuteAction(awvGetCurrentWindow()->vivaSession \"zoomModeY\")",
        "zh": "Y缩放",
        "en": "Zoom Y",
        "tag": "default"
      },
      "Z": {
        "raw": "<Key>Z",
        "cmd": "_ddtExecuteAction(awvGetCurrentWindow()->vivaSession \"zoomModeXY\")",
        "zh": "XY缩放",
        "en": "Zoom XY",
        "tag": "default"
      },
      "[": {
        "raw": "<Key>[",
        "cmd": "_ddtExecuteAction(awvGetCurrentWindow()->vivaSession \"zoomOut\")",
        "zh": "缩小",
        "en": "Zoom Out",
        "tag": "default"
      },
      "]": {
        "raw": "<Key>]",
        "cmd": "_ddtExecuteAction(awvGetCurrentWindow()->vivaSession \"zoomIn\")",
        "zh": "放大",
        "en": "Zoom In",
        "tag": "default"
      }
    },
    "shift": {
      "C": {
        "raw": "Shift<Key>C",
        "cmd": "_ddtExecuteAction(awvGetCurrentWindow()->vivaSession \"copy\")",
        "zh": "复制",
        "en": "Copy",
        "tag": "default"
      },
      "D": {
        "raw": "Shift<Key>D",
        "cmd": "_ddtExecuteAction(awvGetCurrentWindow()->vivaSession \"createDeltaMarker\")",
        "zh": "建差值标",
        "en": "New Delta",
        "tag": "default"
      },
      "E": {
        "raw": "Shift<Key>E",
        "cmd": "_vivaDeleteAllTraces()",
        "zh": "删曲线",
        "en": "Del Trace",
        "tag": "default"
      },
      "F": {
        "raw": "Shift<Key>F",
        "cmd": "_ddtExecuteAction(awvGetCurrentWindow()->vivaSession \"fitSmith\")",
        "zh": "Smith圆",
        "en": "Fit Smith",
        "tag": "default"
      },
      "F11": {
        "raw": "Shift<Key>F11",
        "cmd": "deToggleToolbars() deToggleAssistants()",
        "zh": "工具栏",
        "en": "Toolbars",
        "tag": "default"
      },
      "G": {
        "raw": "Shift<Key>G",
        "cmd": "_vivaToggleMajorGrids()",
        "zh": "主网格",
        "en": "Major Grd",
        "tag": "default"
      },
      "N": {
        "raw": "Shift<Key>N",
        "cmd": "_ddtExecuteAction(awvGetCurrentWindow()->vivaSession \"nextBookmark\")",
        "zh": "下书签",
        "en": "Next Bm",
        "tag": "default"
      },
      "P": {
        "raw": "Shift<Key>P",
        "cmd": "_ddtExecuteAction(awvGetCurrentWindow()->vivaSession \"prevBookmark\")",
        "zh": "上书签",
        "en": "Prev Bm",
        "tag": "default"
      },
      "Q": {
        "raw": "Shift<Key>Q",
        "cmd": "_ddtExecuteAction(awvGetCurrentWindow()->vivaSession \"editGraphProperties\")",
        "zh": "图属性",
        "en": "Graph Prop",
        "tag": "default"
      },
      "S": {
        "raw": "Shift<Key>S",
        "cmd": "_ddtExecuteAction(awvGetCurrentWindow()->vivaSession \"startPreparedMeasurementSignalListener\")",
        "zh": "startPre",
        "en": "startPrepa",
        "tag": "custom"
      },
      "U": {
        "raw": "Shift<Key>U",
        "cmd": "_ddtExecuteAction(awvGetCurrentWindow()->vivaSession \"redo\")",
        "zh": "重做",
        "en": "Redo",
        "tag": "default"
      }
    },
    "ctrl": {
      "A": {
        "raw": "Ctrl<Key>A",
        "cmd": "_ddtExecuteAction(awvGetCurrentWindow()->vivaSession \"selectAllTracesInStrip\")",
        "zh": "选轨线",
        "en": "Sel Strip",
        "tag": "default"
      },
      "E": {
        "raw": "Ctrl<Key>E",
        "cmd": "_vivaDeleteAllMarkers()",
        "zh": "删标尺",
        "en": "Del Mrk",
        "tag": "default"
      },
      "F": {
        "raw": "Ctrl<Key>F",
        "cmd": "_ddtExecuteAction(awvGetCurrentWindow()->vivaSession \"fitTrace\")",
        "zh": "适应曲线",
        "en": "Fit Trace",
        "tag": "default"
      },
      "F11": {
        "raw": "Ctrl<Key>F11",
        "cmd": "deToggleToolbars()",
        "zh": "工具栏",
        "en": "Toolbars",
        "tag": "default"
      },
      "L": {
        "raw": "Ctrl<Key>L",
        "cmd": "_ddtExecuteAction(awvGetCurrentWindow()->vivaSession \"graphLoadState\")",
        "zh": "载状态",
        "en": "Load State",
        "tag": "default"
      },
      "N": {
        "raw": "Ctrl<Key>N",
        "cmd": "awvCreatePlotWindow()",
        "zh": "新波形窗",
        "en": "New Plot",
        "tag": "default"
      },
      "Q": {
        "raw": "Ctrl<Key>Q",
        "cmd": "_vvCloseAllWindows(awvGetCurrentWindow()->vivaSession)",
        "zh": "关全部窗",
        "en": "Close All",
        "tag": "default"
      },
      "R": {
        "raw": "Ctrl<Key>R",
        "cmd": "_ddtUpdateGraph(awvGetCurrentWindow()->vivaSession _vivaMapSubwinId(awvGetCurrentWindow()->vivaSession awvGetCurrentWindow() awvGetCurrentSubwindow(awvGetCurrentWindow())) nil nil)",
        "zh": "刷新波形",
        "en": "Refresh",
        "tag": "default"
      },
      "S": {
        "raw": "Ctrl<Key>S",
        "cmd": "_ddtExecuteAction(awvGetCurrentWindow()->vivaSession \"graphSaveState\")",
        "zh": "存状态",
        "en": "Save State",
        "tag": "default"
      },
      "V": {
        "raw": "Ctrl<Key>V",
        "cmd": "_ddtExecuteAction(awvGetCurrentWindow()->vivaSession \"paste\")",
        "zh": "粘贴",
        "en": "Paste",
        "tag": "default"
      },
      "X": {
        "raw": "Ctrl<Key>X",
        "cmd": "_ddtExecuteAction(awvGetCurrentWindow()->vivaSession \"cut\")",
        "zh": "剪切",
        "en": "Cut",
        "tag": "default"
      }
    },
    "cs": {
      "A": {
        "raw": "ShiftCtrl<Key>A",
        "cmd": "_ddtExecuteAction(awvGetCurrentWindow()->vivaSession \"selectAllTraces\")",
        "zh": "选全线",
        "en": "Sel AllTr",
        "tag": "default"
      }
    }
  }
}
