/* @ds-bundle: {"format":4,"namespace":"KaizenHealthDesignSystem_869e5e","components":[{"name":"Button","sourcePath":"components/actions/Button.jsx"},{"name":"FavoriteButton","sourcePath":"components/actions/FavoriteButton.jsx"},{"name":"FileActionButton","sourcePath":"components/actions/FileActionButton.jsx"},{"name":"IconButton","sourcePath":"components/actions/IconButton.jsx"},{"name":"LabelButton","sourcePath":"components/actions/LabelButton.jsx"},{"name":"ChatBubble","sourcePath":"components/ai/ChatBubble.jsx"},{"name":"ChatInput","sourcePath":"components/ai/ChatInput.jsx"},{"name":"MemoryChip","sourcePath":"components/ai/MemoryChip.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"Accordion","sourcePath":"components/data/Accordion.jsx"},{"name":"Avatar","sourcePath":"components/data/Avatar.jsx"},{"name":"Badge","sourcePath":"components/data/Badge.jsx"},{"name":"Card","sourcePath":"components/data/Card.jsx"},{"name":"DocumentCard","sourcePath":"components/data/DocumentCard.jsx"},{"name":"GroupCard","sourcePath":"components/data/GroupCard.jsx"},{"name":"LineChart","sourcePath":"components/data/LineChart.jsx"},{"name":"ListItem","sourcePath":"components/data/ListItem.jsx"},{"name":"NewsCard","sourcePath":"components/data/NewsCard.jsx"},{"name":"ProgressBar","sourcePath":"components/data/ProgressBar.jsx"},{"name":"Tag","sourcePath":"components/data/Tag.jsx"},{"name":"Alert","sourcePath":"components/feedback/Alert.jsx"},{"name":"Banner","sourcePath":"components/feedback/Banner.jsx"},{"name":"BottomSheet","sourcePath":"components/feedback/BottomSheet.jsx"},{"name":"Dialog","sourcePath":"components/feedback/Dialog.jsx"},{"name":"Skeleton","sourcePath":"components/feedback/Skeleton.jsx"},{"name":"Spinner","sourcePath":"components/feedback/Spinner.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Chip","sourcePath":"components/forms/Chip.jsx"},{"name":"DatePicker","sourcePath":"components/forms/DatePicker.jsx"},{"name":"DaySelector","sourcePath":"components/forms/DaySelector.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"InputDropdown","sourcePath":"components/forms/InputDropdown.jsx"},{"name":"Picker","sourcePath":"components/forms/Picker.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"SearchBar","sourcePath":"components/forms/SearchBar.jsx"},{"name":"SegmentedControl","sourcePath":"components/forms/SegmentedControl.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Textarea","sourcePath":"components/forms/Textarea.jsx"},{"name":"GoBackButton","sourcePath":"components/navigation/GoBackButton.jsx"},{"name":"Pagination","sourcePath":"components/navigation/Pagination.jsx"},{"name":"TabBar","sourcePath":"components/navigation/TabBar.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"},{"name":"TopBar","sourcePath":"components/navigation/TopBar.jsx"}],"sourceHashes":{"assets/kaizen-icons.js":"829770b67dd7","components/actions/Button.jsx":"2279efec94e5","components/actions/FavoriteButton.jsx":"041b7ea15a4d","components/actions/FileActionButton.jsx":"4d6c279a2e90","components/actions/IconButton.jsx":"dfc5e496df3f","components/actions/LabelButton.jsx":"2e0896dba899","components/ai/ChatBubble.jsx":"e831bd4dcd43","components/ai/ChatInput.jsx":"c7b35e7d7cd8","components/ai/MemoryChip.jsx":"156253b40360","components/core/Icon.jsx":"75cbf116f8e8","components/data/Accordion.jsx":"b5e5a255eb21","components/data/Avatar.jsx":"1753f21b41ba","components/data/Badge.jsx":"330c05c938ed","components/data/Card.jsx":"e35f8433c27d","components/data/DocumentCard.jsx":"e59590e628c9","components/data/GroupCard.jsx":"8ad360ca3df6","components/data/LineChart.jsx":"531b20b8f5d4","components/data/ListItem.jsx":"7532bef264d2","components/data/NewsCard.jsx":"324d82a06b64","components/data/ProgressBar.jsx":"1b2b29e8373a","components/data/Tag.jsx":"7f83d6d4689d","components/feedback/Alert.jsx":"22da2bcae459","components/feedback/Banner.jsx":"2fa830007786","components/feedback/BottomSheet.jsx":"b898c183bc0a","components/feedback/Dialog.jsx":"2056c99aaea2","components/feedback/Skeleton.jsx":"06f671ad58ae","components/feedback/Spinner.jsx":"dd5b62c481e6","components/feedback/Toast.jsx":"287c5620edcd","components/forms/Checkbox.jsx":"c05b978eb459","components/forms/Chip.jsx":"d537dd6e05a5","components/forms/DatePicker.jsx":"1b937e7619dd","components/forms/DaySelector.jsx":"c96637248a50","components/forms/Input.jsx":"9a2959bf9eb3","components/forms/InputDropdown.jsx":"8be30a5672d4","components/forms/Picker.jsx":"6cba352d4317","components/forms/Radio.jsx":"2b8f3a93d7f8","components/forms/SearchBar.jsx":"2bf59435f06a","components/forms/SegmentedControl.jsx":"83dc7a6eaebe","components/forms/Switch.jsx":"69aed06e7706","components/forms/Textarea.jsx":"61ef2a4d5da0","components/navigation/GoBackButton.jsx":"6808f8b810c1","components/navigation/Pagination.jsx":"0769f69a94cb","components/navigation/TabBar.jsx":"de380c952f5e","components/navigation/Tabs.jsx":"cc9a7a96a696","components/navigation/TopBar.jsx":"b3bee00ffedf","ui_kits/mobile-app/screens.jsx":"b7f010c1432f"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.KaizenHealthDesignSystem_869e5e = window.KaizenHealthDesignSystem_869e5e || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// assets/kaizen-icons.js
try { (() => {
// Kaizen Health icon set — extracted verbatim from the product icon registry (src/assets/icons/svgs.js)
window.KaizenIcons = {
  "Kaizen": {
    "viewBox": "0 0 24 24",
    "body": "<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M13.0506 4.97864C12.4796 4.56602 11.7119 4.5614 11.1361 4.96713L5.36117 9.17882C4.91869 9.49057 4.65517 10 4.65517 10.5436V17.6234C4.65517 18.8393 5.90721 19.6456 7.00396 19.1361L10.1099 17.6932C9.94083 17.5642 9.77354 17.4276 9.60895 17.2862C8.95107 16.7211 8.28256 16.0317 7.64701 15.3135C6.70037 14.2437 6.7595 12.9043 7.46343 11.9901C8.15513 11.0917 9.41847 10.6645 10.7043 11.1891L11.9007 11.6773L13.1641 11.1754C14.4618 10.6597 15.7255 11.1057 16.4077 12.0171C17.1016 12.9441 17.1433 14.2904 16.1761 15.3505C15.5268 16.0622 14.8475 16.7438 14.1837 17.3022C14.0256 17.4352 13.8654 17.5638 13.7038 17.6858L17.0104 19.1835C18.1057 19.6796 19.3448 18.8732 19.3448 17.6642V10.5247C19.3448 9.98812 19.088 9.48437 18.655 9.17141L13.0506 4.97864ZM11.9009 18.6961L16.3312 20.7027C18.5218 21.6949 21 20.0821 21 17.6642V10.5247C21 9.45151 20.4864 8.44401 19.6203 7.8181L14.0159 3.62533C12.8739 2.80009 11.3386 2.79086 10.1869 3.60231L4.41199 7.814C3.52704 8.4375 3 9.45638 3 10.5436V17.6234C3 20.0551 5.50407 21.6677 7.69757 20.6487L11.9009 18.6961ZM11.8971 16.8748C12.2426 16.7012 12.6555 16.4165 13.1223 16.0239C13.7106 15.529 14.3358 14.9046 14.9569 14.2237C15.3702 13.7708 15.3117 13.3215 15.0858 13.0196C14.8482 12.7023 14.3724 12.4863 13.7718 12.725L12.3544 13.2881C12.0579 13.4059 11.7277 13.4044 11.4322 13.2838L10.0824 12.7331C9.48722 12.4902 9.0114 12.6993 8.7717 13.0106C8.54423 13.306 8.47969 13.7496 8.88302 14.2054C9.48988 14.8912 10.1031 15.5205 10.6834 16.019C11.144 16.4146 11.553 16.7008 11.8971 16.8748Z\" />",
    "filled": true
  },
  "Calendar": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M18 5H6C4.89543 5 4 5.89543 4 7V19C4 20.1046 4.89543 21 6 21H18C19.1046 21 20 20.1046 20 19V7C20 5.89543 19.1046 5 18 5Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M16 3V7\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M8 3V7\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M4 11H20\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M11 15H12\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M12 15V18\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "Close": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M6 6L18 18M18 6L6 18L18 6Z\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "Open": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M13.4444 4H9C6.23857 4 4 6.23858 4 9V16C4 18.7614 6.23858 21 9 21H16C18.7614 21 21 18.7614 21 16V11.4549\" stroke-width=\"1.7\" /><path d=\"M20.9428 8.36393V4.12129M20.9428 4.12129H16.7002M20.9428 4.12129L13.5789 11.4852\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "Book": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M5.17459 18.3741C7.55059 18.5454 9.61913 19.5174 10.8383 20.2238C11.5592 20.6412 12.4408 20.6412 13.1617 20.2238C14.3809 19.5174 16.4494 18.5454 18.8254 18.3741C20.0406 18.2866 21 17.3136 21 16.0954V5.75371C21 4.38182 19.7994 3.33004 18.4362 3.4789C16.2246 3.72117 14.3137 4.62507 13.1617 5.2935C12.4408 5.7109 11.5592 5.7109 10.8383 5.2935C9.68627 4.62507 7.77535 3.72117 5.56378 3.4789C4.19968 3.33004 3 4.38182 3 5.75371V16.0954C3 17.3136 3.95935 18.2866 5.17459 18.3741Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M15.3848 9.36106L17.5701 8.49414M15.3848 13.8573L17.5701 12.9903\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M12 5.60742V10.2631\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "Bookmark": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M6.75 4.75C6.75 3.7835 7.5335 3 8.5 3H15.5C16.4665 3 17.25 3.7835 17.25 4.75V20L12 16.5L6.75 20V4.75Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "ArrowNarrowLeft": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M5 12H19\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M5 12L9 16\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M5 12L9 8\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "ArrowNarrowRight": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M5 12H19\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M15 16L19 12\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M15 8L19 12\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "ArrowNarrowUp": {
    "viewBox": "0 0 24 24",
    "body": "<g stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 12h14M5 12l4 4M5 12l4-4\" transform=\"rotate(90 12 12)\" /></g>",
    "filled": false
  },
  "ArrowNarrowDown": {
    "viewBox": "0 0 24 24",
    "body": "<g stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 12h14M5 12l4 4M5 12l4-4\" transform=\"rotate(270 12 12)\" /></g>",
    "filled": false
  },
  "AlertCircle": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M12 21.5C16.9706 21.5 21 17.4706 21 12.5C21 7.52944 16.9706 3.5 12 3.5C7.02944 3.5 3 7.52944 3 12.5C3 17.4706 7.02944 21.5 12 21.5Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M12 8.5V12.5\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M12 16.5H12.01H12Z\" fill=\"#EC1461\" /><path d=\"M12 16.5H12.01\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "FileText": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M14 3V7C14 7.26522 14.1054 7.51957 14.2929 7.70711C14.4804 7.89464 14.7348 8 15 8H19\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M17 21H7C6.46957 21 5.96086 20.7893 5.58579 20.4142C5.21071 20.0391 5 19.5304 5 19V5C5 4.46957 5.21071 3.96086 5.58579 3.58579C5.96086 3.21071 6.46957 3 7 3H14L19 8V19C19 19.5304 18.7893 20.0391 18.4142 20.4142C18.0391 20.7893 17.5304 21 17 21Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M9 9H10\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M9 13H15\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M9 17H15\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "Signature": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M11.7143 4L15.6733 8.10562C15.7957 8.23262 15.7057 8.44444 15.5293 8.44444H12.5714C12.2857 8.44444 11.7143 8.26667 11.7143 7.55556C11.7143 6.84444 11.7143 4.88889 11.7143 4ZM11.7143 4H6.14286C4.85714 4 4 4.88889 4 6.22222C4 7.64444 4 14.6667 4 18.2222C4 18.8148 4.34286 20 5.71429 20C7.08571 20 11.6571 20 13.9429 20C14.5143 20 15.6571 19.6444 15.6571 18.2222\" stroke-width=\"1.5\" stroke-linecap=\"round\" /><path d=\"M7 16.9632C7.28614 17.0617 7.91565 17.0223 8.14456 16.077C8.4307 14.8953 9.00298 14.0091 9.28912 15.1908C9.57526 16.3724 9.57526 17.2586 9.8614 16.3724C10.1475 15.4862 11.0764 16.6678 11.2921 16.6678C11.9788 16.6678 12.9136 16.6678 13.2951 16.6678M13.2951 16.6678L15.5842 16.077L19.9487 12.0208C20.044 11.8239 20.048 10.9369 19.5902 10.4642C19.0179 9.87341 18.0767 9.91478 17.7905 10.2102C17.5616 10.4465 15.2027 12.926 13.8674 14.3045L13.2951 16.6678Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" />",
    "filled": false
  },
  "Publish": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M7.39474 12L4.93308 5.47374C4.60796 4.61181 5.52246 3.80601 6.33662 4.23703L19.3306 11.1162C20.0401 11.4918 20.0401 12.5082 19.3306 12.8838L6.33662 19.763C5.52247 20.194 4.60796 19.3882 4.93308 18.5263L7.39474 12ZM7.39474 12H12.5\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "Share": {
    "viewBox": "0 0 24 24",
    "body": "<circle cx=\"6.5\" cy=\"11.5\" r=\"2.75\" stroke-width=\"1.5\" /><circle cx=\"17.5\" cy=\"6.5\" r=\"2.75\" stroke-width=\"1.5\" /><circle cx=\"17.5\" cy=\"17.5\" r=\"2.75\" stroke-width=\"1.5\" /><path d=\"M8.5 12.5L15.5 16.5\" stroke-width=\"1.5\" /><path d=\"M15.5 7L8.5 11\" stroke-width=\"1.5\" />",
    "filled": false
  },
  "ShareBox": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M4 12V19C4 19.5523 4.44772 20 5 20H19C19.5523 20 20 19.5523 20 19V12\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M16 6L12 2L8 6M12 2V15\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "Share_3": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M13 4.41421C13 3.52331 14.0771 3.07714 14.7071 3.70711L21.2724 10.2724C21.6708 10.6708 21.6616 11.3196 21.2519 11.7065L14.6866 17.9071C14.0489 18.5094 13 18.0573 13 17.1801V14C8.55599 14 5.72416 17.0228 4.24864 19.2304C3.94271 19.6881 3.04801 19.4527 3.08707 18.9035C3.58555 11.8968 6.29422 7.5 13 7.5V4.41421Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "Share_4": {
    "viewBox": "0 0 21 19",
    "body": "<path d=\"M11 2.41421C11 1.52331 12.0771 1.07714 12.7071 1.70711L19.2724 8.2724C19.6708 8.67084 19.6616 9.31963 19.2519 9.70652L12.6866 15.9071C12.0489 16.5094 11 16.0573 11 15.1801V12C6.55599 12 3.72416 15.0228 2.24864 17.2304C1.94271 17.6881 1.04801 17.4527 1.08707 16.9035C1.58555 9.89682 4.29422 5.5 11 5.5V2.41421Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M4.5 3.5L21 20\" stroke-width=\"1.5\" />",
    "filled": false
  },
  "Flag": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M5.25 21.25V15.25M5.25 15.25V5.25C5.25 4.85218 5.40804 4.47064 5.68934 4.18934C5.97064 3.90804 6.35218 3.75 6.75 3.75H17.836C18.0187 3.74999 18.1979 3.80002 18.3541 3.89466C18.5104 3.9893 18.6377 4.12493 18.7223 4.28684C18.8069 4.44874 18.8456 4.63072 18.8341 4.81304C18.8225 4.99535 18.7613 5.17103 18.657 5.321L15.75 9.5L18.657 13.679C18.7613 13.8289 18.8225 14.0045 18.834 14.1867C18.8456 14.3689 18.807 14.5509 18.7226 14.7127C18.6381 14.8746 18.5109 15.0102 18.3548 15.1049C18.1987 15.1997 18.0196 15.2498 17.837 15.25H5.25Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "Kai": {
    "viewBox": "0 0 24 24",
    "body": "<path clip-rule=\"evenodd\" d=\"M9.14968 4.5H17.4364C19.4043 4.5 21 6.20004 21 8.29817V12.7293C21 15.2365 19.9912 16.9719 18.6657 18.0486C17.4038 19.0738 15.924 19.453 14.907 19.4987L14.877 19.5H6.56361C4.59628 19.5 3 17.8012 3 15.7025V11.0585C3 8.65616 4.06237 6.99793 5.37443 5.97142C6.62853 4.99026 8.09357 4.5879 9.09428 4.50461L9.14968 4.5ZM14.847 17.9806C16.4228 17.9099 19.5746 16.7606 19.5746 12.7293V8.29817C19.5746 7.03946 18.6173 6.0194 17.4364 6.0194H9.20525C7.61198 6.152 4.42544 7.34547 4.42544 11.0585V15.7025C4.42544 16.9612 5.38273 17.9806 6.56361 17.9806H14.847Z\" /><path clip-rule=\"evenodd\" d=\"M8 13.1934C8.38297 13.1934 8.69344 12.883 8.69344 12.5C8.69344 12.117 8.38297 11.8066 8 11.8066C7.61703 11.8066 7.30656 12.117 7.30656 12.5C7.30656 12.883 7.61703 13.1934 8 13.1934ZM8 14.5C9.10457 14.5 10 13.6046 10 12.5C10 11.3954 9.10457 10.5 8 10.5C6.89543 10.5 6 11.3954 6 12.5C6 13.6046 6.89543 14.5 8 14.5Z\" /><path clip-rule=\"evenodd\" d=\"M16 13.1934C16.383 13.1934 16.6934 12.883 16.6934 12.5C16.6934 12.117 16.383 11.8066 16 11.8066C15.617 11.8066 15.3066 12.117 15.3066 12.5C15.3066 12.883 15.617 13.1934 16 13.1934ZM16 14.5C17.1046 14.5 18 13.6046 18 12.5C18 11.3954 17.1046 10.5 16 10.5C14.8954 10.5 14 11.3954 14 12.5C14 13.6046 14.8954 14.5 16 14.5Z\" /><path clip-rule=\"evenodd\" d=\"M10.5 12.5C10.5163 13.6083 11.1816 14.5 12 14.5C12.8184 14.5 13.4837 13.6083 13.5 12.5H10.5Z\" />",
    "filled": true
  },
  "Star": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M12 17.75L5.82799 20.995L7.00699 14.122L2.00699 9.25501L8.90699 8.25501L11.993 2.00201L15.079 8.25501L21.979 9.25501L16.979 14.122L18.158 20.995L12 17.75Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "DotsVertical": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M12 11C11.4477 11 11 11.4477 11 12C11 12.5523 11.4477 13 12 13C12.5523 13 13 12.5523 13 12C13 11.4477 12.5523 11 12 11Z\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M12 4C11.4477 4 11 4.44772 11 5C11 5.55228 11.4477 6 12 6C12.5523 6 13 5.55228 13 5C13 4.44772 12.5523 4 12 4Z\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M12 18C11.4477 18 11 18.4477 11 19C11 19.5523 11.4477 20 12 20C12.5523 20 13 19.5523 13 19C13 18.4477 12.5523 18 12 18Z\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "DotsHorizontal": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M11 12C11 12.5523 11.4477 13 12 13C12.5523 13 13 12.5523 13 12C13 11.4477 12.5523 11 12 11C11.4477 11 11 11.4477 11 12Z\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M4 12C4 12.5523 4.44772 13 5 13C5.55228 13 6 12.5523 6 12C6 11.4477 5.55228 11 5 11C4.44772 11 4 11.4477 4 12Z\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M18 12C18 12.5523 18.4477 13 19 13C19.5523 13 20 12.5523 20 12C20 11.4477 19.5523 11 19 11C18.4477 11 18 11.4477 18 12Z\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "Filter": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M4 7H10\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M14 7H20\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M4 17H8\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M12 17H20\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M12 9C13.1046 9 14 8.10457 14 7C14 5.89543 13.1046 5 12 5C10.8954 5 10 5.89543 10 7C10 8.10457 10.8954 9 12 9Z\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M10 19C11.1046 19 12 18.1046 12 17C12 15.8954 11.1046 15 10 15C8.89543 15 8 15.8954 8 17C8 18.1046 8.89543 19 10 19Z\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "LayoutList": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M18 4H6C4.89543 4 4 4.89543 4 6V8C4 9.10457 4.89543 10 6 10H18C19.1046 10 20 9.10457 20 8V6C20 4.89543 19.1046 4 18 4Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M18 14H6C4.89543 14 4 14.8954 4 16V18C4 19.1046 4.89543 20 6 20H18C19.1046 20 20 19.1046 20 18V16C20 14.8954 19.1046 14 18 14Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "User": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M12 11C14.2091 11 16 9.20914 16 7C16 4.79086 14.2091 3 12 3C9.79086 3 8 4.79086 8 7C8 9.20914 9.79086 11 12 11Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M6 21V19C6 17.9391 6.42143 16.9217 7.17157 16.1716C7.92172 15.4214 8.93913 15 10 15H14C15.0609 15 16.0783 15.4214 16.8284 16.1716C17.5786 16.9217 18 17.9391 18 19V21\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "Users": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M3 21V19C3 17.9391 3.42143 16.9217 4.17157 16.1716C4.92172 15.4214 5.93913 15 7 15H11C12.0609 15 13.0783 15.4214 13.8284 16.1716C14.5786 16.9217 15 17.9391 15 19V21\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M21 21V19C20.9949 18.1172 20.6979 17.2608 20.1553 16.5644C19.6126 15.868 18.8548 15.3707 18 15.15\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "Invite": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M3 21V19C3 17.9391 3.42143 16.9217 4.17157 16.1716C4.92172 15.4214 5.93913 15 7 15H11C12.0609 15 13.0783 15.4214 13.8284 16.1716C14.5786 16.9217 15 17.9391 15 19V21\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M16 9L22 9\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M19 12L19 6\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "NoImage": {
    "viewBox": "0 0 24 24",
    "body": "<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M16.303 2.75H7.651C4.639 2.75 2.75 4.884 2.75 7.904V16.05C2.75 19.07 4.631 21.204 7.651 21.204H16.298C19.323 21.204 21.203 19.07 21.203 16.05V7.904C21.207 4.884 19.326 2.75 16.303 2.75Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M9.692 7.846C9.692 8.866 8.866 9.692 7.846 9.692C6.827 9.692 6 8.866 6 7.846C6 6.826 6.827 6 7.846 6C8.865 6.001 9.691 6.827 9.692 7.846Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M21 13.4995C20.1012 12.8469 18.5 12.4995 17 13.4995C15.262 14.6582 15.3084 16.4995 13.5 16.4995C11 16.4995 9.5 17.4995 9.5 17.4995C7 18.9995 6.5 20.4995 6.5 20.4995\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M20.4961 4.5625L3.49609 19.5625\" stroke-width=\"1.5\" />",
    "filled": false
  },
  "ImageRecognition": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M21 8.46809V6.89091C21 4.74064 19.2574 2.99805 17.1072 2.99805H15.8501\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M3 8.46809V6.89091C3 4.74064 4.74259 2.99805 6.89286 2.99805H8.18205\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M3 15.5332V17.1104C3 19.2597 4.74259 21.0023 6.89286 21.0023H8.14994\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M20.9994 15.5332V17.1104C20.9994 19.2597 19.2568 21.0023 17.1066 21.0023H15.8174\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M14.4353 6.80261H9.56083C7.86502 6.80261 6.80078 8.00508 6.80078 9.70595V14.2944C6.80078 15.9959 7.86052 17.1978 9.56083 17.1978H14.4319C16.1362 17.1978 17.192 15.9959 17.192 14.2944V9.70595C17.1976 8.00508 16.1384 6.80261 14.4353 6.80261Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M17.1991 13.6748C17.1991 13.6748 15.7897 12.0402 14.5919 12.0587C13.1677 12.0808 13.171 14.4434 11.8319 14.4434C10.7114 14.4434 10.3541 13.8829 9.30792 13.8829C8.13936 13.8829 7.12549 15.7397 7.12549 15.7397\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M10.2362 10.1966L10.247 10.2074M10.4949 10.202C10.4949 10.3417 10.3817 10.4549 10.2421 10.4549C10.1025 10.4549 9.98926 10.3417 9.98926 10.202C9.98926 10.0624 10.1025 9.94922 10.2421 9.94922C10.3817 9.94922 10.4949 10.0624 10.4949 10.202Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "Minus": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M5 12H19\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "Plus": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M12 5V19\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M5 12H19\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "NavPlus": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M13.8462 1.84615C13.8462 0.825 13.0212 0 12 0C10.9788 0 10.1538 0.825 10.1538 1.84615V10.1538H1.84615C0.825 10.1538 0 10.9788 0 12C0 13.0212 0.825 13.8462 1.84615 13.8462H10.1538V22.1538C10.1538 23.175 10.9788 24 12 24C13.0212 24 13.8462 23.175 13.8462 22.1538V13.8462H22.1538C23.175 13.8462 24 13.0212 24 12C24 10.9788 23.175 10.1538 22.1538 10.1538H13.8462V1.84615Z\" />",
    "filled": true
  },
  "Bell": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M10 5C10 4.46957 10.2107 3.96086 10.5858 3.58579C10.9609 3.21071 11.4696 3 12 3C12.5304 3 13.0391 3.21071 13.4142 3.58579C13.7893 3.96086 14 4.46957 14 5C15.1484 5.54303 16.1274 6.38833 16.8321 7.4453C17.5367 8.50227 17.9404 9.73107 18 11V14C18.0753 14.6217 18.2954 15.2171 18.6428 15.7381C18.9902 16.2592 19.4551 16.6914 20 17H4C4.54494 16.6914 5.00981 16.2592 5.35719 15.7381C5.70457 15.2171 5.92474 14.6217 6 14V11C6.05956 9.73107 6.4633 8.50227 7.16795 7.4453C7.8726 6.38833 8.85159 5.54303 10 5\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M9 17V18C9 18.7956 9.31607 19.5587 9.87868 20.1213C10.4413 20.6839 11.2044 21 12 21C12.7956 21 13.5587 20.6839 14.1213 20.1213C14.6839 19.5587 15 18.7956 15 18V17\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "BellChecked": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M11.5 17H4C4.54494 16.6914 5.00981 16.2592 5.35719 15.7381C5.70457 15.2171 5.92474 14.6217 6 14V11C6.05956 9.73107 6.4633 8.50227 7.16795 7.4453C7.8726 6.38833 8.85159 5.54303 10 5C10 4.46957 10.2107 3.96086 10.5858 3.58579C10.9609 3.21071 11.4696 3 12 3C12.5304 3 13.0391 3.21071 13.4142 3.58579C13.7893 3.96086 14 4.46957 14 5C15.1484 5.54303 16.1274 6.38833 16.8321 7.4453C17.5367 8.50227 17.9404 9.73107 18 11V14C18.0153 14.1287 18.037 14.256 18.065 14.382M9 17V18C8.99985 18.7094 9.25111 19.3959 9.70917 19.9377C10.1672 20.4794 10.8024 20.8412 11.502 20.959M15 19L17 21L21 17\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "BellSettings": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M12 17H4C4.54494 16.6914 5.00981 16.2592 5.35719 15.7381C5.70457 15.2171 5.92474 14.6217 6 14V11C6.05956 9.73107 6.4633 8.50227 7.16795 7.4453C7.8726 6.38833 8.85159 5.54303 10 5C10 4.46957 10.2107 3.96086 10.5858 3.58579C10.9609 3.21071 11.4696 3 12 3C12.5304 3 13.0391 3.21071 13.4142 3.58579C13.7893 3.96086 14 4.46957 14 5C15.1484 5.54303 16.1274 6.38833 16.8321 7.4453C17.5367 8.50227 17.9404 9.73107 18 11V11.5M19.001 21C18.4706 21 17.9619 20.7893 17.5868 20.4142C17.2117 20.0391 17.001 19.5304 17.001 19C17.001 18.4696 17.2117 17.9609 17.5868 17.5858C17.9619 17.2107 18.4706 17 19.001 17M19.001 21C19.5314 21 20.0401 20.7893 20.4152 20.4142C20.7903 20.0391 21.001 19.5304 21.001 19C21.001 18.4696 20.7903 17.9609 20.4152 17.5858C20.0401 17.2107 19.5314 17 19.001 17M19.001 21V22.5M19.001 17V15.5M22.032 17.25L20.733 18M17.27 20L15.97 20.75M15.97 17.25L17.27 18M20.733 20L22.033 20.75M9 17V18C9 18.7956 9.31607 19.5587 9.87868 20.1213C10.4413 20.6839 11.2044 21 12 21\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "Attachment": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M10.5 7.5V16C10.5 16.5 10.9 17.5 12.5 17.5C14.1 17.5 14.5 16.5 14.5 16V5.5C14.5 4.5 13.9 2.5 11.5 2.5C8.5 2.5 8 5 8 5.5C8 5.9 8 13.6667 8 17.5C8 18.8333 8.9 21.5 12.5 21.5C16.1 21.5 17 18.8333 17 17.5V7.5\" stroke-width=\"1.5\" stroke-linecap=\"round\" />",
    "filled": false
  },
  "AiAttachment": {
    "viewBox": "0 0 24 24",
    "body": "<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M11.452 2.5L12.6218 3.70955L5.12818 11.451C3.58261 13.0488 3.58261 15.6473 5.12818 17.2442C5.8771 18.0179 6.87316 18.4442 7.93173 18.4442C8.9903 18.4442 9.98641 18.0179 10.7353 17.2442L18.149 9.58442C19.0706 8.63218 19.0706 7.08369 18.149 6.13146C17.2558 5.20771 15.6983 5.21056 14.8069 6.13053C11.9716 9.05768 10.382 10.6988 7.54674 13.626C7.39417 13.7836 7.31057 13.9934 7.31057 14.2165C7.31057 14.4397 7.39417 14.6495 7.54765 14.807C7.85274 15.1251 8.38658 15.1232 8.69167 14.807L14.7867 8.5106L15.9565 9.72015L9.86236 16.0166C8.90027 17.0087 7.33814 17.0068 6.3779 16.0166C5.41762 15.0244 5.41762 13.4086 6.3779 12.4174L13.638 4.92289C14.3952 4.13963 15.4051 3.70764 16.4784 3.70764C17.5507 3.70764 18.5597 4.13865 19.3196 4.92289C20.8854 6.5416 20.8854 9.17525 19.3196 10.794L11.9051 18.4528C10.8437 19.5493 9.43323 20.1532 7.93173 20.1532C6.43118 20.1532 5.01977 19.5493 3.95844 18.4528C1.76776 16.1894 1.76776 12.5057 3.95844 10.2424L11.452 2.5Z\" /><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M17.6409 13.9059C17.8326 13.906 18.0195 13.968 18.1753 14.0832C18.3312 14.1985 18.4483 14.3612 18.5102 14.5486L18.6297 14.9075C18.7657 15.3193 18.9911 15.6935 19.2888 16.0012C19.5866 16.309 19.9486 16.5422 20.3471 16.6829L20.6944 16.8054C20.8756 16.8695 21.0329 16.9906 21.1443 17.1516C21.2556 17.3126 21.3154 17.5056 21.3154 17.7035C21.3154 17.9014 21.2556 18.0944 21.1443 18.2554C21.0329 18.4164 20.8756 18.5375 20.6944 18.6016L20.3471 18.7251C19.9485 18.8656 19.5864 19.0986 19.2885 19.4062C18.9906 19.7137 18.7649 20.0878 18.6287 20.4995L18.5102 20.8584C18.4481 21.0456 18.3309 21.2081 18.175 21.3231C18.0192 21.4382 17.8324 21.5 17.6409 21.5C17.4493 21.5 17.2626 21.4382 17.1067 21.3231C16.9509 21.2081 16.8337 21.0456 16.7716 20.8584L16.6522 20.4995C16.5162 20.0877 16.2906 19.7135 15.9929 19.4058C15.6952 19.098 15.3332 18.8648 14.9347 18.7241L14.5874 18.6016C14.4062 18.5375 14.2489 18.4164 14.1376 18.2554C14.0262 18.0944 13.9663 17.9014 13.9663 17.7035C13.9663 17.5056 14.0262 17.3126 14.1376 17.1516C14.2489 16.9906 14.4062 16.8695 14.5874 16.8054L14.9347 16.6819C15.3333 16.5414 15.6955 16.3084 15.9933 16.0009C16.2912 15.6933 16.5169 15.3192 16.6531 14.9075L16.7716 14.5486C16.8335 14.3612 16.9506 14.1985 17.1065 14.0832C17.2624 13.968 17.4492 13.906 17.6409 13.9059Z\" />",
    "filled": true
  },
  "Camera": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M5 7H6C6.53043 7 7.03914 6.78929 7.41421 6.41421C7.78929 6.03914 8 5.53043 8 5C8 4.73478 8.10536 4.48043 8.29289 4.29289C8.48043 4.10536 8.73478 4 9 4H15C15.2652 4 15.5196 4.10536 15.7071 4.29289C15.8946 4.48043 16 4.73478 16 5C16 5.53043 16.2107 6.03914 16.5858 6.41421C16.9609 6.78929 17.4696 7 18 7H19C19.5304 7 20.0391 7.21071 20.4142 7.58579C20.7893 7.96086 21 8.46957 21 9V18C21 18.5304 20.7893 19.0391 20.4142 19.4142C20.0391 19.7893 19.5304 20 19 20H5C4.46957 20 3.96086 19.7893 3.58579 19.4142C3.21071 19.0391 3 18.5304 3 18V9C3 8.46957 3.21071 7.96086 3.58579 7.58579C3.96086 7.21071 4.46957 7 5 7\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M12 16C13.6569 16 15 14.6569 15 13C15 11.3431 13.6569 10 12 10C10.3431 10 9 11.3431 9 13C9 14.6569 10.3431 16 12 16Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "AiCamera": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M20.713 8.1281L20.467 8.6941C20.4286 8.78627 20.3637 8.865 20.2806 8.92038C20.1975 8.97575 20.0999 9.00531 20 9.00531C19.9001 9.00531 19.8025 8.97575 19.7194 8.92038C19.6363 8.865 19.5714 8.78627 19.533 8.6941L19.287 8.1281C18.8545 7.12683 18.0624 6.32402 17.067 5.8781L16.308 5.5391C16.2159 5.49675 16.1379 5.42887 16.0832 5.34353C16.0286 5.25819 15.9995 5.15896 15.9995 5.0576C15.9995 4.95625 16.0286 4.85702 16.0832 4.77168C16.1379 4.68633 16.2159 4.61846 16.308 4.5761L17.025 4.2571C18.0454 3.79848 18.8511 2.96599 19.276 1.9311L19.529 1.3201C19.5662 1.22546 19.631 1.1442 19.715 1.08693C19.799 1.02966 19.8983 0.999023 20 0.999023C20.1017 0.999023 20.201 1.02966 20.285 1.08693C20.369 1.1442 20.4338 1.22546 20.471 1.3201L20.724 1.9301C21.1485 2.96518 21.9538 3.79804 22.974 4.2571L23.692 4.5771C23.7838 4.61958 23.8615 4.68745 23.916 4.77268C23.9705 4.85791 23.9994 4.95695 23.9994 5.0581C23.9994 5.15926 23.9705 5.2583 23.916 5.34353C23.8615 5.42876 23.7838 5.49663 23.692 5.5391L22.932 5.8771C21.9368 6.32347 21.1451 7.12663 20.713 8.1281ZM9 3.0001H14V5.0001H9.828L7.828 7.0001H4V19.0001H20V11.0001H22V20.0001C22 20.2653 21.8946 20.5197 21.7071 20.7072C21.5196 20.8947 21.2652 21.0001 21 21.0001H3C2.73478 21.0001 2.48043 20.8947 2.29289 20.7072C2.10536 20.5197 2 20.2653 2 20.0001V6.0001C2 5.73489 2.10536 5.48053 2.29289 5.293C2.48043 5.10546 2.73478 5.0001 3 5.0001H7L9 3.0001ZM12 18.0001C10.5413 18.0001 9.14236 17.4206 8.11091 16.3892C7.07946 15.3577 6.5 13.9588 6.5 12.5001C6.5 11.0414 7.07946 9.64247 8.11091 8.61102C9.14236 7.57957 10.5413 7.0001 12 7.0001C13.4587 7.0001 14.8576 7.57957 15.8891 8.61102C16.9205 9.64247 17.5 11.0414 17.5 12.5001C17.5 13.9588 16.9205 15.3577 15.8891 16.3892C14.8576 17.4206 13.4587 18.0001 12 18.0001ZM12 16.0001C12.9283 16.0001 13.8185 15.6314 14.4749 14.975C15.1313 14.3186 15.5 13.4284 15.5 12.5001C15.5 11.5718 15.1313 10.6816 14.4749 10.0252C13.8185 9.36885 12.9283 9.0001 12 9.0001C11.0717 9.0001 10.1815 9.36885 9.52513 10.0252C8.86875 10.6816 8.5 11.5718 8.5 12.5001C8.5 13.4284 8.86875 14.3186 9.52513 14.975C10.1815 15.6314 11.0717 16.0001 12 16.0001Z\" />",
    "filled": true
  },
  "Crown": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M12 5L16 13L21 8.33333L19 19H5L3 8.33333L8 13L12 5Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "Trash": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M9 7.5V4.5C9 4.23478 9.10536 3.98043 9.29289 3.79289C9.48043 3.60536 9.73478 3.5 10 3.5H14C14.2652 3.5 14.5196 3.60536 14.7071 3.79289C14.8946 3.98043 15 4.23478 15 4.5V7.5M4 7.5H20H4ZM10 11.5V17.5V11.5ZM14 11.5V17.5V11.5ZM5 7.5L6 19.5C6 20.0304 6.21071 20.5391 6.58579 20.9142C6.96086 21.2893 7.46957 21.5 8 21.5H16C16.5304 21.5 17.0391 21.2893 17.4142 20.9142C17.7893 20.5391 18 20.0304 18 19.5L19 7.5H5Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "Search": {
    "viewBox": "0 0 24 24",
    "body": "<circle cx=\"11.7666\" cy=\"11.7666\" r=\"8.98856\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M18.0183 18.4851L21.5423 22\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "ClipboardList": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M9 5H7C6.46957 5 5.96086 5.21071 5.58579 5.58579C5.21071 5.96086 5 6.46957 5 7V19C5 19.5304 5.21071 20.0391 5.58579 20.4142C5.96086 20.7893 6.46957 21 7 21H17C17.5304 21 18.0391 20.7893 18.4142 20.4142C18.7893 20.0391 19 19.5304 19 19V7C19 6.46957 18.7893 5.96086 18.4142 5.58579C18.0391 5.21071 17.5304 5 17 5H15M9 5C9 5.53043 9.21071 6.03914 9.58579 6.41421C9.96086 6.78929 10.4696 7 11 7H13C13.5304 7 14.0391 6.78929 14.4142 6.41421C14.7893 6.03914 15 5.53043 15 5M9 5C9 4.46957 9.21071 3.96086 9.58579 3.58579C9.96086 3.21071 10.4696 3 11 3H13C13.5304 3 14.0391 3.21071 14.4142 3.58579C14.7893 3.96086 15 4.46957 15 5M12 12H15M12 16H15M9 12H9.01M9 16H9.01\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "Clipboard": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M19.4 20H9.6C9.44087 20 9.28826 19.9368 9.17574 19.8243C9.06321 19.7117 9 19.5591 9 19.4V9.6C9 9.44087 9.06321 9.28826 9.17574 9.17574C9.28826 9.06321 9.44087 9 9.6 9H19.4C19.5591 9 19.7117 9.06321 19.8243 9.17574C19.9368 9.28826 20 9.44087 20 9.6V19.4C20 19.5591 19.9368 19.7117 19.8243 19.8243C19.7117 19.9368 19.5591 20 19.4 20Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M15 9V4.6C15 4.44087 14.9368 4.28826 14.8243 4.17574C14.7117 4.06321 14.5591 4 14.4 4H4.6C4.44087 4 4.28826 4.06321 4.17574 4.17574C4.06321 4.28826 4 4.44087 4 4.6V14.4C4 14.5591 4.06321 14.7117 4.17574 14.8243C4.28826 14.9368 4.44087 15 4.6 15H9\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "Pill": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M11.3578 4.97671L4.30108 12.0333C2.7263 13.6091 2.7263 16.1618 4.30108 17.7375C5.87587 19.3122 8.43045 19.3122 10.0052 17.7375L17.0619 10.6809C18.6375 9.10514 18.6375 6.55149 17.0619 4.97671C15.4871 3.40099 12.9334 3.40099 11.3578 4.97671Z\" stroke-width=\"1.44\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M7.83 8.50488L13.5342 14.209\" stroke-width=\"1.44\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M13.5994 9.87616L15.0256 8.52368\" stroke-width=\"1.44\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M16.6984 11.3586C18.8019 11.7117 20.4 13.5462 20.4 15.7505C20.4 18.2145 18.4058 20.2087 15.9409 20.2087C13.7375 20.2087 11.9115 18.6189 11.55 16.5155\" stroke-width=\"1.44\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "Check": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M5 12L10 17L20 7\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "SortDescending": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M4 6H13M4 12H11M4 18H11M15 15L18 18M18 18L21 15M18 18V6\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "SortAscending": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M4 18H13M4 12H11M4 6H11M15 9L18 6M18 6L21 9M18 6V18\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "Global": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M12.0002 21.1666C17.0628 21.1666 21.1668 17.0626 21.1668 12C21.1668 6.93737 17.0628 2.83331 12.0002 2.83331C6.93755 2.83331 2.8335 6.93737 2.8335 12C2.8335 17.0626 6.93755 21.1666 12.0002 21.1666Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M8.33363 3.75H9.25029C7.46279 9.10333 7.46279 14.8967 9.25029 20.25H8.33363\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M14.75 3.75C16.5375 9.10333 16.5375 14.8967 14.75 20.25\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M3.75 15.6667V14.75C9.10333 16.5375 14.8967 16.5375 20.25 14.75V15.6667\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M3.75 9.24999C9.10333 7.46249 14.8967 7.46249 20.25 9.24999\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "Refresh": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M17.539 16.4945C16.1033 18.5753 13.6953 19.9383 10.9692 19.9383C6.57114 19.9383 3 16.3764 3 11.9692C3 7.57114 6.57114 4 10.9692 4C15.3037 4 18.8293 7.45302 18.9474 11.7602\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M21.0001 7.57715L19.1909 11.8561L14.9355 10.0569\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "Settings": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.723 1.723 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37 1 .608 2.296.07 2.572-1.065z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M12 15a3 3 0 100-6 3 3 0 000 6z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "Photo": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M15 8H15.01\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M17 4H7C5.34315 4 4 5.34315 4 7V17C4 18.6569 5.34315 20 7 20H17C18.6569 20 20 18.6569 20 17V7C20 5.34315 18.6569 4 17 4Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M4 15L8 11C8.45606 10.5612 8.97339 10.3301 9.5 10.3301C10.0266 10.3301 10.5439 10.5612 11 11L16 16\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M14 14L15 13C15.4561 12.5612 15.9734 12.3301 16.5 12.3301C17.0266 12.3301 17.5439 12.5612 18 13L20 15\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "AiPhoto": {
    "viewBox": "0 0 24 24",
    "body": "<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M20 3C20.5304 3 21.0392 3.21071 21.4142 3.58579C21.7893 3.96086 22 4.46957 22 5V19C22 19.5304 21.7893 20.0391 21.4142 20.4142C21.0392 20.7893 20.5304 21 20 21H4.00001C3.46958 21 2.96087 20.7893 2.5858 20.4142C2.21073 20.0391 2.00001 19.5304 2.00001 19V13C2.00001 12.7348 2.10537 12.4804 2.2929 12.2929C2.48044 12.1054 2.7348 12 3.00001 12C3.26523 12 3.51958 12.1054 3.70712 12.2929C3.89466 12.4804 4.00001 12.7348 4.00001 13V15.1L8.99501 10.106C9.11109 9.98989 9.2489 9.89779 9.40058 9.83495C9.55226 9.77211 9.71483 9.73977 9.87901 9.73977C10.0432 9.73977 10.2058 9.77211 10.3574 9.83495C10.5091 9.89779 10.6469 9.98989 10.763 10.106L14.828 14.172L16.066 12.934C16.1821 12.8179 16.3199 12.7258 16.4716 12.6629C16.6233 12.6001 16.7858 12.5678 16.95 12.5678C17.1142 12.5678 17.2768 12.6001 17.4284 12.6629C17.5801 12.7258 17.7179 12.8179 17.834 12.934L20 15.101V5H12C11.7348 5 11.4804 4.89464 11.2929 4.70711C11.1054 4.51957 11 4.26522 11 4C11 3.73478 11.1054 3.48043 11.2929 3.29289C11.4804 3.10536 11.7348 3 12 3H20ZM9.87901 12.05L4.00001 17.93V19H20V17.929L16.95 14.879L16.243 15.586L16.45 15.793C16.6322 15.9816 16.733 16.2342 16.7307 16.4964C16.7284 16.7586 16.6232 17.0094 16.4378 17.1948C16.2524 17.3802 16.0016 17.4854 15.7394 17.4877C15.4772 17.49 15.2246 17.3892 15.036 17.207L9.87901 12.05ZM5.00001 2C5.18709 2 5.37042 2.05248 5.52916 2.15147C5.68791 2.25046 5.8157 2.392 5.89801 2.56L5.94601 2.677L6.07601 3.055C6.21321 3.45718 6.43429 3.82563 6.72461 4.13594C7.01492 4.44625 7.36785 4.69135 7.76001 4.855L7.94501 4.925L8.32301 5.054C8.51015 5.11797 8.67411 5.236 8.79418 5.39316C8.91424 5.55031 8.98501 5.73954 8.99753 5.93691C9.01005 6.13429 8.96377 6.33094 8.86453 6.50201C8.7653 6.67308 8.61756 6.81089 8.44001 6.898L8.32301 6.946L7.94501 7.076C7.54283 7.2132 7.17438 7.43428 6.86407 7.72459C6.55376 8.01491 6.30866 8.36783 6.14501 8.76L6.07501 8.945L5.94601 9.323C5.88204 9.51014 5.76401 9.6741 5.60685 9.79416C5.4497 9.91423 5.26047 9.98499 5.0631 9.99752C4.86572 10.01 4.66907 9.96376 4.498 9.86452C4.32693 9.76528 4.18913 9.61755 4.10201 9.44L4.05401 9.323L3.92401 8.945C3.78681 8.54282 3.56573 8.17437 3.27542 7.86406C2.9851 7.55375 2.63218 7.30865 2.24001 7.145L2.05501 7.075L1.67701 6.946C1.48987 6.88203 1.32591 6.764 1.20585 6.60684C1.08579 6.44969 1.01502 6.26046 1.0025 6.06309C0.989972 5.86571 1.03626 5.66906 1.13549 5.49799C1.23473 5.32692 1.38246 5.18911 1.56001 5.102L1.67701 5.054L2.05501 4.924C2.4572 4.7868 2.82564 4.56572 3.13595 4.27541C3.44627 3.98509 3.69136 3.63217 3.85501 3.24L3.92501 3.055L4.05401 2.677C4.12139 2.47959 4.24881 2.30818 4.41844 2.18679C4.58807 2.06539 4.79142 2.00008 5.00001 2ZM15.5 7C15.8978 7 16.2794 7.15804 16.5607 7.43934C16.842 7.72064 17 8.10218 17 8.5C17 8.89782 16.842 9.27936 16.5607 9.56066C16.2794 9.84196 15.8978 10 15.5 10C15.1022 10 14.7207 9.84196 14.4394 9.56066C14.158 9.27936 14 8.89782 14 8.5C14 8.10218 14.158 7.72064 14.4394 7.43934C14.7207 7.15804 15.1022 7 15.5 7Z\" />",
    "filled": true
  },
  "Scan": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M5.25 3C4.65326 3 4.08097 3.23705 3.65901 3.65901C3.23705 4.08097 3 4.65326 3 5.25V6.75C3 6.94891 2.92098 7.13968 2.78033 7.28033C2.63968 7.42098 2.44891 7.5 2.25 7.5C2.05109 7.5 1.86032 7.42098 1.71967 7.28033C1.57902 7.13968 1.5 6.94891 1.5 6.75V5.25C1.5 4.25544 1.89509 3.30161 2.59835 2.59835C3.30161 1.89509 4.25544 1.5 5.25 1.5H6.75C6.94891 1.5 7.13968 1.57902 7.28033 1.71967C7.42098 1.86032 7.5 2.05109 7.5 2.25C7.5 2.44891 7.42098 2.63968 7.28033 2.78033C7.13968 2.92098 6.94891 3 6.75 3H5.25ZM5.25 21C4.65326 21 4.08097 20.7629 3.65901 20.341C3.23705 19.919 3 19.3467 3 18.75V17.25C3 17.0511 2.92098 16.8603 2.78033 16.7197C2.63968 16.579 2.44891 16.5 2.25 16.5C2.05109 16.5 1.86032 16.579 1.71967 16.7197C1.57902 16.8603 1.5 17.0511 1.5 17.25V18.75C1.5 19.7446 1.89509 20.6984 2.59835 21.4017C3.30161 22.1049 4.25544 22.5 5.25 22.5H6.75C6.94891 22.5 7.13968 22.421 7.28033 22.2803C7.42098 22.1397 7.5 21.9489 7.5 21.75C7.5 21.5511 7.42098 21.3603 7.28033 21.2197C7.13968 21.079 6.94891 21 6.75 21H5.25ZM21 5.25C21 4.65326 20.7629 4.08097 20.341 3.65901C19.919 3.23705 19.3467 3 18.75 3H17.25C17.0511 3 16.8603 2.92098 16.7197 2.78033C16.579 2.63968 16.5 2.44891 16.5 2.25C16.5 2.05109 16.579 1.86032 16.7197 1.71967C16.8603 1.57902 17.0511 1.5 17.25 1.5H18.75C19.7446 1.5 20.6984 1.89509 21.4017 2.59835C22.1049 3.30161 22.5 4.25544 22.5 5.25V6.75C22.5 6.94891 22.421 7.13968 22.2803 7.28033C22.1397 7.42098 21.9489 7.5 21.75 7.5C21.5511 7.5 21.3603 7.42098 21.2197 7.28033C21.079 7.13968 21 6.94891 21 6.75V5.25ZM18.75 21C19.3467 21 19.919 20.7629 20.341 20.341C20.7629 19.919 21 19.3467 21 18.75V17.25C21 17.0511 21.079 16.8603 21.2197 16.7197C21.3603 16.579 21.5511 16.5 21.75 16.5C21.9489 16.5 22.1397 16.579 22.2803 16.7197C22.421 16.8603 22.5 17.0511 22.5 17.25V18.75C22.5 19.7446 22.1049 20.6984 21.4017 21.4017C20.6984 22.1049 19.7446 22.5 18.75 22.5H17.25C17.0511 22.5 16.8603 22.421 16.7197 22.2803C16.579 22.1397 16.5 21.9489 16.5 21.75C16.5 21.5511 16.579 21.3603 16.7197 21.2197C16.8603 21.079 17.0511 21 17.25 21H18.75ZM6.75 12C6.75 11.8011 6.82902 11.6103 6.96967 11.4697C7.11032 11.329 7.30109 11.25 7.5 11.25H16.5C16.6989 11.25 16.8897 11.329 17.0303 11.4697C17.171 11.6103 17.25 11.8011 17.25 12C17.25 12.1989 17.171 12.3897 17.0303 12.5303C16.8897 12.671 16.6989 12.75 16.5 12.75H7.5C7.30109 12.75 7.11032 12.671 6.96967 12.5303C6.82902 12.3897 6.75 12.1989 6.75 12ZM7.5 15C7.30109 15 7.11032 15.079 6.96967 15.2197C6.82902 15.3603 6.75 15.5511 6.75 15.75C6.75 15.9489 6.82902 16.1397 6.96967 16.2803C7.11032 16.421 7.30109 16.5 7.5 16.5H12.75C12.9489 16.5 13.1397 16.421 13.2803 16.2803C13.421 16.1397 13.5 15.9489 13.5 15.75C13.5 15.5511 13.421 15.3603 13.2803 15.2197C13.1397 15.079 12.9489 15 12.75 15H7.5ZM6.75 8.25C6.75 8.05109 6.82902 7.86032 6.96967 7.71967C7.11032 7.57902 7.30109 7.5 7.5 7.5H16.5C16.6989 7.5 16.8897 7.57902 17.0303 7.71967C17.171 7.86032 17.25 8.05109 17.25 8.25C17.25 8.44891 17.171 8.63968 17.0303 8.78033C16.8897 8.92098 16.6989 9 16.5 9H7.5C7.30109 9 7.11032 8.92098 6.96967 8.78033C6.82902 8.63968 6.75 8.44891 6.75 8.25Z\" />",
    "filled": true
  },
  "AiScan": {
    "viewBox": "0 0 24 24",
    "body": "<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M18.4255 13.506C18.6172 13.5061 18.8041 13.5681 18.96 13.6834C19.1159 13.7986 19.233 13.9613 19.2949 14.1488L19.4143 14.5076C19.5503 14.9194 19.7758 15.2936 20.0735 15.6013C20.3712 15.9091 20.7332 16.1423 21.1317 16.283L21.4791 16.4055C21.6603 16.4696 21.8176 16.5907 21.9289 16.7517C22.0403 16.9128 22.1001 17.1057 22.1001 17.3036C22.1001 17.5015 22.0403 17.6945 21.9289 17.8555C21.8176 18.0165 21.6603 18.1376 21.4791 18.2017L21.1317 18.3252C20.7332 18.4657 20.3711 18.6987 20.0732 19.0063C19.7753 19.3138 19.5496 19.6879 19.4134 20.0996L19.2949 20.4585C19.2328 20.6457 19.1156 20.8082 18.9597 20.9232C18.8039 21.0383 18.6171 21.1001 18.4255 21.1001C18.234 21.1001 18.0473 21.0383 17.8914 20.9232C17.7355 20.8082 17.6184 20.6457 17.5563 20.4585L17.4368 20.0996C17.3008 19.6878 17.0753 19.3137 16.7776 19.0059C16.4799 18.6981 16.1179 18.4649 15.7194 18.3242L15.372 18.2017C15.1908 18.1376 15.0336 18.0165 14.9222 17.8555C14.8109 17.6945 14.751 17.5015 14.751 17.3036C14.751 17.1057 14.8109 16.9128 14.9222 16.7517C15.0336 16.5907 15.1908 16.4696 15.372 16.4055L15.7194 16.2821C16.118 16.1415 16.4801 15.9086 16.778 15.601C17.0759 15.2934 17.3016 14.9194 17.4378 14.5076L17.5563 14.1488C17.6182 13.9613 17.7353 13.7986 17.8912 13.6834C18.047 13.5681 18.2339 13.5061 18.4255 13.506Z\" /><path d=\"M5 3.8C4.68174 3.8 4.37652 3.92643 4.15147 4.15147C3.92643 4.37652 3.8 4.68174 3.8 5V7.7C3.8 7.9387 3.70518 8.16761 3.5364 8.3364C3.36761 8.50518 3.13869 8.6 2.9 8.6C2.66131 8.6 2.43239 8.50518 2.2636 8.3364C2.09482 8.16761 2 7.9387 2 7.7V5C2 4.20435 2.31607 3.44129 2.87868 2.87868C3.44129 2.31607 4.20435 2 5 2H7.7C7.9387 2 8.16761 2.09482 8.3364 2.2636C8.50518 2.43239 8.6 2.66131 8.6 2.9C8.6 3.13869 8.50518 3.36761 8.3364 3.5364C8.16761 3.70518 7.9387 3.8 7.7 3.8H5ZM5 19.4C4.68174 19.4 4.37652 19.2736 4.15147 19.0485C3.92643 18.8235 3.8 18.5183 3.8 18.2V15.5C3.8 15.2613 3.70518 15.0324 3.5364 14.8636C3.36761 14.6948 3.13869 14.6 2.9 14.6C2.66131 14.6 2.43239 14.6948 2.2636 14.8636C2.09482 15.0324 2 15.2613 2 15.5V18.2C2 18.9957 2.31607 19.7587 2.87868 20.3213C3.44129 20.8839 4.20435 21.2 5 21.2H7.7C7.9387 21.2 8.16761 21.1052 8.3364 20.9364C8.50518 20.7676 8.6 20.5387 8.6 20.3C8.6 20.0613 8.50518 19.8324 8.3364 19.6636C8.16761 19.4948 7.9387 19.4 7.7 19.4H5ZM19.4 5C19.4 4.68174 19.2736 4.37652 19.0485 4.15147C18.8235 3.92643 18.5183 3.8 18.2 3.8H15.5C15.2613 3.8 15.0324 3.70518 14.8636 3.5364C14.6948 3.36761 14.6 3.13869 14.6 2.9C14.6 2.66131 14.6948 2.43239 14.8636 2.2636C15.0324 2.09482 15.2613 2 15.5 2H18.2C18.9957 2 19.7587 2.31607 20.3213 2.87868C20.8839 3.44129 21.2 4.20435 21.2 5V7.7C21.2 7.9387 21.1052 8.16761 20.9364 8.3364C20.7676 8.50518 20.5387 8.6 20.3 8.6C20.0613 8.6 19.8324 8.50518 19.6636 8.3364C19.4948 8.16761 19.4 7.9387 19.4 7.7V5ZM6.8 7.7C6.8 7.46131 6.89482 7.23239 7.0636 7.0636C7.23239 6.89482 7.46131 6.8 7.7 6.8H15.5C15.7387 6.8 15.9676 6.89482 16.1364 7.0636C16.3052 7.23239 16.4 7.46131 16.4 7.7C16.4 7.9387 16.3052 8.16761 16.1364 8.3364C15.9676 8.50518 15.7387 8.6 15.5 8.6H7.7C7.46131 8.6 7.23239 8.50518 7.0636 8.3364C6.89482 8.16761 6.8 7.9387 6.8 7.7ZM7.7 10.4C7.46131 10.4 7.23239 10.4948 7.0636 10.6636C6.89482 10.8324 6.8 11.0613 6.8 11.3C6.8 11.5387 6.89482 11.7676 7.0636 11.9364C7.23239 12.1052 7.46131 12.2 7.7 12.2H15.5C15.7387 12.2 15.9676 12.1052 16.1364 11.9364C16.3052 11.7676 16.4 11.5387 16.4 11.3C16.4 11.0613 16.3052 10.8324 16.1364 10.6636C15.9676 10.4948 15.7387 10.4 15.5 10.4H7.7ZM6.8 14.9C6.8 14.6613 6.89482 14.4324 7.0636 14.2636C7.23239 14.0948 7.46131 14 7.7 14H11.9C12.1387 14 12.3676 14.0948 12.5364 14.2636C12.7052 14.4324 12.8 14.6613 12.8 14.9C12.8 15.1387 12.7052 15.3676 12.5364 15.5364C12.3676 15.7052 12.1387 15.8 11.9 15.8H7.7C7.46131 15.8 7.23239 15.7052 7.0636 15.5364C6.89482 15.3676 6.8 15.1387 6.8 14.9Z\" />",
    "filled": true
  },
  "Grow": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M14.409 8.96703L20.0045 8.13619\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M20.8353 13.7317L20.0045 8.13618\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M19.9998 8.5L12.9998 17L8.49988 11.5001L4 17\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "Heart": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M19.4998 12.572L11.9998 20L4.49981 12.572C4.00512 12.0906 3.61546 11.512 3.35536 10.8726C3.09527 10.2333 2.97037 9.54694 2.98855 8.85693C3.00673 8.16691 3.16758 7.48813 3.46097 6.86333C3.75436 6.23853 4.17395 5.68125 4.6933 5.22657C5.21265 4.7719 5.82052 4.42968 6.47862 4.22147C7.13673 4.01327 7.83082 3.94358 8.51718 4.0168C9.20354 4.09001 9.86731 4.30455 10.4667 4.6469C11.0661 4.98925 11.5881 5.45199 11.9998 6.00599C12.4133 5.45602 12.9359 4.99731 13.5349 4.6586C14.1339 4.31988 14.7963 4.10844 15.4807 4.03751C16.1652 3.96658 16.8569 4.03769 17.5126 4.24639C18.1683 4.45508 18.7738 4.79687 19.2914 5.25036C19.8089 5.70385 20.2272 6.25928 20.5202 6.88189C20.8132 7.50449 20.9746 8.18088 20.9941 8.8687C21.0137 9.55653 20.8911 10.241 20.6339 10.8792C20.3768 11.5175 19.9907 12.0958 19.4998 12.578\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "Walk": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M5.6543 12.433C6.90263 11.2917 8.07604 10.1182 9.65421 9.43521C10.1242 9.23283 10.6359 9.1044 11.1263 9.19002C11.7023 9.28635 12.1402 9.6697 12.289 10.2243C12.4914 10.9822 12.1606 11.6643 11.6274 12.1878C11.0728 12.7317 10.3051 13.0829 10.1135 13.9051C10.0171 14.3312 10.1135 14.7905 10.3372 15.1631C10.6681 15.7391 11.2334 16.0914 11.7772 16.465C13.5481 17.6705 14.668 19.4296 15.0941 21.4992\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M9.21713 18.5332C8.47085 19.6745 7.54263 20.7944 6.39062 21.4988\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M15.2363 12.7054C16.3134 12.8416 17.3506 12.6947 18.3469 12.2637\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M15.1493 7.7519C16.313 7.58747 17.1303 6.50552 16.9649 5.33697C16.7985 4.16745 15.7127 3.35599 14.549 3.5214C13.3863 3.68583 12.568 4.76778 12.7344 5.93633C12.8998 7.10487 13.9856 7.91634 15.1493 7.7519Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "Sleep": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M13.1119 4.47461H14.6888L13.1119 6.66783H14.6888\" stroke-width=\"1.44\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M16.6894 5.9707H19.0156L16.6894 9.20611H19.0156\" stroke-width=\"1.44\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M12.1088 19.1028H18.7452C19.1792 19.1028 19.3971 19.1028 19.5766 19.0591C20.1334 18.9233 20.5693 18.488 20.7046 17.9305C20.7488 17.7513 20.7488 17.5339 20.7488 17.0993C20.7488 16.2844 20.7488 15.877 20.6662 15.5409C20.4118 14.4956 19.5958 13.6794 18.5504 13.4247C18.2144 13.3428 17.8073 13.3428 16.9923 13.3428H7.22526C6.41022 13.3428 6.00219 13.3428 5.66619 13.4247C4.62171 13.6794 3.80477 14.4956 3.55037 15.5409C3.46877 15.877 3.46875 16.2844 3.46875 17.0993C3.46875 17.5337 3.46875 17.7514 3.51193 17.9305C3.64825 18.488 4.08316 18.9233 4.64092 19.0591C4.82044 19.1028 5.03743 19.1028 5.47231 19.1028H8.79054\" stroke-width=\"1.44\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M18.6338 20.5685V19.1191\" stroke-width=\"1.44\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M18.6338 13.4279V11.9785\" stroke-width=\"1.44\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M5.59406 20.5685V19.1191\" stroke-width=\"1.44\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M5.61279 11.0675V8.55114C5.61279 7.96119 5.61279 7.66622 5.69793 7.42976C5.8433 7.02596 6.16121 6.70805 6.56501 6.56267C6.80147 6.47754 7.09644 6.47754 7.68639 6.47754H9.93934\" stroke-width=\"1.44\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "Fire": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M10.7919 10.6269C8.38281 10.0759 7.45466 6.99614 7.45466 6.99614C5.73013 8.15582 1.72009 15.3492 6.92622 19.4895C11.8501 23.4055 19.7967 19.9506 18.8296 13.3733C18.2119 9.17197 15.8112 8.33541 13.2224 3.86035C10.5904 6.99614 10.7919 10.6269 10.7919 10.6269Z\" stroke-width=\"1.44\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M11.9309 16.6752C13.0209 16.426 13.5185 14.7401 13.5185 14.7401C14.2988 15.2648 16.1131 18.5194 13.7576 20.3927C11.5298 22.1645 7.93429 20.6014 8.37184 17.6254C8.65134 15.7246 9.73759 15.346 10.9089 13.3213C12.0997 14.7401 11.9309 16.6752 11.9309 16.6752Z\" stroke-width=\"1.44\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "Chart": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M7.37121 10.2017V17.0619\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M12.0382 6.91913V17.0618\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M16.6285 13.8268V17.0619\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M16.6857 2H7.31429C4.04762 2 2 4.31208 2 7.58516V16.4148C2 19.6879 4.0381 22 7.31429 22H16.6857C19.9619 22 22 19.6879 22 16.4148V7.58516C22 4.31208 19.9619 2 16.6857 2Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "Logout": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M14.7056 8.01508V7.15773C14.7056 5.28773 13.2321 3.77151 11.4149 3.77151H7.06169C5.24538 3.77151 3.77197 5.28773 3.77197 7.15773V17.3853C3.77197 19.2553 5.24538 20.7715 7.06169 20.7715H11.4239C13.2357 20.7715 14.7056 19.2599 14.7056 17.3954V16.5289\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M20.7718 12.2715H10.0195\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M18.1572 9.59271L20.7719 12.2714L18.1572 14.9509\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "Location": {
    "viewBox": "0 0 24 24",
    "body": "<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M12 1.5C10.0109 1.5 8.10322 2.29018 6.6967 3.6967C5.29018 5.10322 4.5 7.01088 4.5 9C4.5 10.71 5.34 12.732 6.5655 14.901C7.806 17.0955 9.516 19.5615 11.3895 22.1865L12 23.0415L12.6105 22.1865C14.4855 19.5615 16.194 17.0955 17.4345 14.901C18.66 12.732 19.5 10.71 19.5 9C19.5 8.01509 19.306 7.03982 18.9291 6.12987C18.5522 5.21993 17.9997 4.39314 17.3033 3.6967C16.6069 3.00026 15.7801 2.44781 14.8701 2.0709C13.9602 1.69399 12.9849 1.5 12 1.5ZM12 5.25C11.0054 5.25 10.0516 5.64509 9.34835 6.34835C8.64509 7.05161 8.25 8.00544 8.25 9C8.25 9.99456 8.64509 10.9484 9.34835 11.6517C10.0516 12.3549 11.0054 12.75 12 12.75C12.9946 12.75 13.9484 12.3549 14.6517 11.6517C15.3549 10.9484 15.75 9.99456 15.75 9C15.75 8.00544 15.3549 7.05161 14.6517 6.34835C13.9484 5.64509 12.9946 5.25 12 5.25Z\" />",
    "filled": true
  },
  "Edit": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M12.9493 5.12701L6.79017 11.9325C6.5576 12.191 6.33254 12.7 6.28753 13.0524L6.00995 15.5898C5.91243 16.5061 6.5426 17.1326 7.41284 16.976L9.82849 16.5453C10.1661 16.4826 10.6387 16.2242 10.8713 15.9579L17.0305 9.15237C18.0957 7.97766 18.5759 6.63848 16.9179 5.00171C15.2675 3.3806 14.0146 3.95229 12.9493 5.12701Z\" stroke-width=\"1.5\" stroke-miterlimit=\"10\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M12 7C12.2104 8.42913 13.6398 9.85502 15 10\" stroke-width=\"1.5\" stroke-miterlimit=\"10\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M5 20H19\" stroke-width=\"1.5\" stroke-miterlimit=\"10\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "ShieldDone": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M20.4485 8.54495L20.4485 8.54516L20.4477 8.58722C20.4298 9.60191 20.4054 10.9807 20.4054 12.879C20.4054 16.1019 18.5701 18.3062 16.6309 19.7426C14.6883 21.1815 12.6997 21.802 12.556 21.8453L12.5524 21.8464C12.5333 21.8523 12.5106 21.856 12.4834 21.856C12.4561 21.856 12.4334 21.8523 12.4144 21.8464L12.4107 21.8453C12.267 21.802 10.2785 21.1815 8.33586 19.7426C6.39666 18.3062 4.56138 16.1019 4.56138 12.879C4.56138 10.9836 4.53699 9.60477 4.51904 8.59008L4.5183 8.54816L4.5183 8.54796L4.51825 8.54559C4.51006 8.09231 4.50308 7.70674 4.50077 7.37315L4.50049 6.99531C4.50481 6.37262 4.53751 6.01458 4.60926 5.76255C4.67289 5.53904 4.77196 5.38222 4.97266 5.18182L4.97338 5.1811C5.01696 5.13742 5.1404 5.04803 5.37596 4.91927C5.59883 4.79745 5.88585 4.65953 6.22143 4.51166C6.89174 4.21632 7.73134 3.89204 8.58677 3.59042C9.44177 3.28895 10.3049 3.01281 11.0211 2.81277C11.3795 2.71267 11.6966 2.63288 11.955 2.57853C12.2234 2.52207 12.3971 2.5 12.4834 2.5C12.5695 2.5 12.7431 2.52206 13.0114 2.57852C13.2697 2.63288 13.5867 2.71267 13.9451 2.81277C14.6611 3.0128 15.5243 3.28895 16.3794 3.59043C17.2349 3.89205 18.0746 4.21634 18.7452 4.51169C19.081 4.65956 19.3682 4.79751 19.5913 4.91935C19.827 5.04809 19.9509 5.1376 19.9948 5.18155C20.1337 5.32041 20.2184 5.43359 20.2779 5.55293C20.3378 5.67297 20.3846 5.82433 20.4164 6.05316C20.4833 6.53624 20.4718 7.25349 20.4485 8.54495ZM5.34798 5.51514L5.3302 5.52999L5.31386 5.54642C5.07983 5.78173 5.03127 6.08108 5.01121 6.45766C4.9904 6.84851 4.99912 7.48232 5.01846 8.53777L5.01846 8.53816L5.01929 8.5854C5.03721 9.60619 5.06138 10.9833 5.06138 12.879C5.06138 15.6855 6.61091 17.6918 8.25748 19.026C9.90122 20.3578 11.6919 21.0643 12.3153 21.2853L12.4828 21.3446L12.6502 21.285C13.2731 21.063 15.064 20.3527 16.7081 19.0195C18.3546 17.6842 19.9054 15.6784 19.9054 12.879C19.9054 10.9516 19.9303 9.56027 19.9493 8.53526L19.9493 8.53493C19.9681 7.4808 19.9767 6.84621 19.9542 6.45333C19.9322 6.06829 19.878 5.7713 19.64 5.53453L19.6245 5.51914L19.6078 5.50515C19.4792 5.39781 19.2769 5.28976 19.0743 5.19147C18.8559 5.08557 18.5838 4.9663 18.279 4.84049C17.6685 4.58851 16.9077 4.30248 16.1423 4.03342C15.3769 3.76435 14.6009 3.5101 13.9596 3.3224C13.6394 3.22867 13.3482 3.15016 13.1063 3.09462C12.8788 3.04238 12.6523 3 12.4834 3C12.3144 3 12.088 3.04238 11.8604 3.09465C11.6186 3.15021 11.3273 3.22877 11.007 3.32258C10.3656 3.51045 9.58929 3.76503 8.82321 4.03475C8.05716 4.30446 7.29523 4.59147 6.68302 4.84491C6.37735 4.97146 6.10425 5.09159 5.88466 5.19853C5.68029 5.29805 5.47753 5.40701 5.34798 5.51514ZM15.8513 10.0469L15.8513 10.047L11.9533 13.946L11.9521 13.9472C11.9191 13.9804 11.8769 14.0035 11.8305 14.0137L11.7624 14.0191C11.7013 14.0156 11.6433 13.9897 11.5995 13.9461C11.5995 13.946 11.5995 13.946 11.5994 13.9459L9.70804 12.0526C9.70795 12.0525 9.70786 12.0524 9.70778 12.0523C9.61026 11.9542 9.61122 11.7949 9.70783 11.6987L9.70904 11.6974C9.8053 11.6009 9.96425 11.6 10.0623 11.6981L11.4231 13.0608L11.7766 13.4149L12.1304 13.0611L15.4984 9.69305C15.5962 9.59532 15.7536 9.59532 15.8513 9.69305C15.9491 9.79079 15.9491 9.94921 15.8513 10.0469Z\" />",
    "filled": true
  },
  "Lock": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M17 11H7C5.89543 11 5 11.8954 5 13V19C5 20.1046 5.89543 21 7 21H17C18.1046 21 19 20.1046 19 19V13C19 11.8954 18.1046 11 17 11Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M12 17C12.5523 17 13 16.5523 13 16C13 15.4477 12.5523 15 12 15C11.4477 15 11 15.4477 11 16C11 16.5523 11.4477 17 12 17Z\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M8 11V7C8 5.93913 8.42143 4.92172 9.17157 4.17157C9.92172 3.42143 10.9391 3 12 3C13.0609 3 14.0783 3.42143 14.8284 4.17157C15.5786 4.92172 16 5.93913 16 7V11\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "YellowLock": {
    "viewBox": "0 0 24 35",
    "body": "<path fill=\"url(#pattern0_3441_27689)\" d=\"M0 0H24V35H0z\" /><defs><pattern id=\"pattern0_3441_27689\" patternContentUnits=\"objectBoundingBox\" width=\"1\" height=\"1\" ><use xlink:href=\"#image0_3441_27689\" transform=\"matrix(.0032 0 0 .0022 .001 0)\" /></pattern><image id=\"image0_3441_27689\" width=\"312\" height=\"456\" preserveAspectRatio=\"none\" xlink:href=\"data:image/png;base64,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\" /></defs>",
    "filled": true
  },
  "ChevronLeft": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M15 6L9 12L15 18\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "ChevronRight": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M9 6L15 12L9 18\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "ChevronUp": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M6 15L12 9L18 15\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "ChevronDown": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M6 9L12 15L18 9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "CloudDownload": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M18.5637 17.36C20.0008 16.711 21 15.2651 21 13.5858C21 10.9899 19.1698 9.44677 16.897 9.44579C16.897 7.81315 15.6165 4.54688 12 4.54688C8.38346 4.54688 7.10303 7.81315 7.10303 9.44579C4.83308 9.46525 3 10.9899 3 13.5858C3 15.2651 3.99924 16.711 5.43632 17.36\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M12.0003 19.4516L12 12.457\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M9.22852 16.6797L11.9995 19.4507L14.7706 16.6797\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "UserShield": {
    "viewBox": "0 0 24 24",
    "body": "<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M15.9322 19.6797C15.9322 19.6797 18.0966 19.0238 18.0966 17.2173C18.0966 15.4099 18.1754 15.2695 18.002 15.0952C17.8276 14.92 16.2162 14.3588 15.9322 14.3588C15.6482 14.3588 14.036 14.9208 13.8624 15.0952C13.689 15.2687 13.767 15.4099 13.767 17.2173C13.767 19.0238 15.9322 19.6797 15.9322 19.6797Z\" stroke-width=\"1.44\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M14.97 8.12232C14.97 10.2219 13.2672 11.9247 11.1676 11.9247C9.068 11.9247 7.36523 10.2219 7.36523 8.12232C7.36523 6.02188 9.068 4.31995 11.1676 4.31995C13.2672 4.31995 14.97 6.02188 14.97 8.12232Z\" stroke-width=\"1.44\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M5.21436 19.0673C5.21436 17.1238 6.74776 14.7037 11.167 14.7037\" stroke-width=\"1.44\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "MessagesQuestion": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M11.9769 20.9027C14.4247 20.9112 16.8753 19.8836 18.6211 17.8125C21.2332 14.7138 21.3154 10.0638 18.8069 6.88084C15.5413 2.73582 9.50949 2.47634 5.89656 6.10148C3.25549 8.75056 2.68508 12.6754 4.16479 15.8857C4.28802 16.1938 4.76508 17.0406 5.08529 17.598C5.26734 17.9146 5.24867 18.3052 5.03861 18.603C4.82762 18.9009 4.56063 19.2822 4.35244 19.5951C3.97994 20.1543 4.37578 20.9037 5.04608 20.9027L5.56577 20.9025C7.84509 20.9016 11.1827 20.9001 11.9769 20.9027Z\" stroke-width=\"1.44\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M11.7842 15.9393V15.9461\" stroke-width=\"1.44\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M11.783 13.7807C11.7727 12.9929 12.487 12.6585 13.0191 12.3541C13.6661 11.9962 14.1057 11.4257 14.1057 10.6342C14.1057 9.46143 13.16 8.52002 11.9987 8.52002C10.8298 8.52002 9.89258 9.46143 9.89258 10.6342\" stroke-width=\"1.44\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "ServerCloud": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M20.9998 12.3249V7.78211C20.9998 4.84279 18.9187 3 15.9735 3H8.02633C5.08117 3 3 4.83404 3 7.78211V16.2158C3 19.1648 5.08117 20.9998 8.02633 20.9998H8.94286\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M12.2199 12H3.02344\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M7.36328 16.1348H7.88576\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M7.36328 7.86523H7.88576M12.1017 7.86523H16.6357\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M13.6046 16.7964C12.4487 16.8071 11.5156 17.5836 11.5156 18.9048C11.5156 19.7601 12.0245 20.4966 12.7562 20.8274C13.0636 20.952 13.3701 20.9996 13.6026 20.9996H18.59C18.8226 20.9996 19.131 20.9539 19.4424 20.8294C20.174 20.4986 20.6809 19.7601 20.6809 18.9048C20.6809 17.5836 19.7479 16.8071 18.592 16.7964C18.592 15.9655 17.9401 14.3027 16.0983 14.3027C14.2565 14.3027 13.6046 15.9655 13.6046 16.7964Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "Head": {
    "viewBox": "0 0 36 38",
    "body": "<path d=\"M13.8575 37V34.4847C13.8575 33.8271 13.3212 33.284 12.6367 33.249L7.49349 33.0176C6.4578 32.9644 5.59324 32.2406 5.39768 31.2631L5.16154 26.8525C4.73039 24.6973 1.13448 25.995 1.53039 23.5877C2.07437 21.4516 3.68368 19.3354 4.08391 17.3529C4.97113 12.958 4.40587 7.60966 9.06186 3.84133C11.9071 1.53843 15.3625 0.928681 19.0025 1.00642C25.0744 1.13591 30.7528 3.60983 33.2891 9.22071C35.7648 14.6951 33.2897 19.2416 31.1564 24.1723C29.5208 27.9528 30.5206 37 30.5206 37\" stroke-width=\"1.7\" stroke-linecap=\"round\" />",
    "filled": false
  },
  "Chest": {
    "viewBox": "0 0 36 38",
    "body": "<path d=\"M7.59534 37C9.11664 31.5143 9.11915 22.221 7.59534 14.6421\" stroke-width=\"1.7\" stroke-linecap=\"round\" /><path d=\"M12.9286 1V4.16842C12.9286 4.72071 12.4809 5.16842 11.9286 5.16842H6.07143C4.54762 5.16842 1.5 6.30526 1.5 10.8526C1.5 15.4 1.5 30.1789 1.5 37\" stroke-width=\"1.7\" stroke-linecap=\"round\" /><path d=\"M27.4047 37C25.8834 31.5143 25.8809 22.221 27.4047 14.6421\" stroke-width=\"1.7\" stroke-linecap=\"round\" /><path d=\"M17.5 30.5576L17.5 31.3155\" stroke-width=\"1.7\" stroke-linecap=\"round\" /><path d=\"M22.0714 1V4.16842C22.0714 4.72071 22.5191 5.16842 23.0714 5.16842H28.9286C30.4524 5.16842 33.5 6.30526 33.5 10.8526C33.5 15.4 33.5 30.1789 33.5 37\" stroke-width=\"1.7\" stroke-linecap=\"round\" /><path d=\"M9.11926 20.7053C10.248 21.2772 13.0473 22.0779 15.2145 20.7053\" stroke-width=\"1.7\" stroke-linecap=\"round\" /><path d=\"M25.8807 20.7053C24.752 21.2772 21.9527 22.0779 19.7855 20.7053\" stroke-width=\"1.7\" stroke-linecap=\"round\" />",
    "filled": false
  },
  "Back": {
    "viewBox": "0 0 36 38",
    "body": "<path d=\"M7.59534 37C9.11664 31.5143 9.11914 22.221 7.59534 14.6421\" stroke-width=\"1.7\" stroke-linecap=\"round\" /><path d=\"M17.5 17.1733L17.5 28.8068\" stroke-width=\"1.7\" stroke-linecap=\"round\" /><path d=\"M12.9286 1V4.16842C12.9286 4.72071 12.4808 5.16842 11.9286 5.16842H6.07142C4.54761 5.16842 1.5 6.30526 1.5 10.8526C1.5 15.4 1.5 30.1789 1.5 37\" stroke-width=\"1.7\" stroke-linecap=\"round\" /><path d=\"M27.4047 37C25.8834 31.5143 25.8809 22.221 27.4047 14.6421\" stroke-width=\"1.7\" stroke-linecap=\"round\" /><path d=\"M17.5 17.1733L17.5 28.8068\" stroke-width=\"1.7\" stroke-linecap=\"round\" /><path d=\"M22.0714 1V4.16842C22.0714 4.72071 22.5192 5.16842 23.0714 5.16842H28.9286C30.4524 5.16842 33.5 6.30526 33.5 10.8526C33.5 15.4 33.5 30.1789 33.5 37\" stroke-width=\"1.7\" stroke-linecap=\"round\" />",
    "filled": false
  },
  "Abdomen": {
    "viewBox": "0 0 36 38",
    "body": "<path d=\"M4.42081 1C4.83626 2.49282 5.16863 7.26986 3.17444 14.4354C1.18025 21.601 1.37413 32.4641 1.72034 37\" stroke-width=\"1.7\" stroke-linecap=\"round\" /><path d=\"M17.5 29.0957L17.5 36.9\" stroke-width=\"1.7\" stroke-linecap=\"round\" /><path d=\"M30.1688 1.17188C29.7537 2.65756 29.4216 7.41173 31.4142 14.543C33.4068 21.6743 33.2131 32.4855 32.8671 36.9996\" stroke-width=\"1.7\" stroke-linecap=\"round\" /><path d=\"M1.5 24.4126C6.1245 24.8031 15.9632 26.6621 17.5 29.8756\" stroke-width=\"1.7\" /><path d=\"M33.5 24.4131C28.8755 24.8036 19.0368 26.6626 17.5 29.8761\" stroke-width=\"1.7\" /><path d=\"M2.75854 16.3306H31.8405\" stroke-width=\"1.7\" /><path d=\"M17.2997 9.0957L17.2997 10.472\" stroke-width=\"1.7\" stroke-linecap=\"round\" />",
    "filled": false
  },
  "Legs": {
    "viewBox": "0 0 36 38",
    "body": "<path d=\"M45.6143 15.9594L37.7286 10.8377C36.6429 10.1061 34.06 8.78905 32.4143 9.37438C30.7686 9.95972 23.8429 17.4227 20.5857 21.0811L13.5572 28.2149C12.8143 28.8856 10.6086 30.4465 7.7286 31.3245C5.61522 31.9688 3.6803 32.3898 2.43867 32.6165C1.86999 32.7203 1.49312 33.277 1.80796 33.7618C2.34651 34.5912 3.42447 35.5113 5.3286 35.7145C8.75717 36.0803 8.75717 34.4341 12.0143 35.7145C14.62 36.7388 15.8429 35.2877 16.1286 34.4341L16.9316 31.5209C16.9673 31.3913 16.9697 31.2523 17.0086 31.1236C17.1722 30.5826 18.1605 29.4916 21.2715 28.2149C24.592 26.8522 27.9125 24.4742 30.4533 21.0811M45.6143 29.6782C42.7 26.3857 36.5972 19.2885 35.5 17.2398C35.2729 16.8158 35.0419 16.5307 34.8143 16.3528M30.4533 21.0811C31.3231 19.9196 32.1014 18.6392 32.7572 17.2398C33.1197 16.5629 33.9422 15.6712 34.8143 16.3528M30.4533 21.0811V28.13C30.4533 28.1865 30.449 28.2412 30.4388 28.2968C30.184 29.692 29.2306 32.7568 27.2347 35.4377C26.8426 35.9643 26.999 36.7284 27.6404 36.8686C28.9055 37.1451 30.6183 37.0821 31.9 35.7145C34.1286 33.3366 32.5857 33.3366 35.5 30.7757C38.4143 28.2149 37.9 27.6661 36.3572 26.3857C34.8143 25.1053 34.6429 24.9224 34.8143 21.0811C34.9515 18.0081 34.8715 16.6485 34.8143 16.3528\" stroke-width=\"1.7\" stroke-linecap=\"round\" /><path d=\"M30.1858 10.2571C30.1858 8.31711 30.3045 4.13774 30.7792 2.94046C31.3726 1.44387 34.0429 -0.551593 38.0484 2.94046C41.2528 5.7341 44.4275 8.98227 45.6144 10.2571\" stroke-width=\"1.7\" stroke-linecap=\"round\" />",
    "filled": false
  },
  "Arms": {
    "viewBox": "0 0 36 38",
    "body": "<path d=\"M35.9857 26.7142C34.4001 25.6478 29.8553 24.0925 24.1872 26.2328C23.9875 26.3082 23.769 26.3222 23.5607 26.2754C21.9627 25.9166 18.3185 25.451 14.194 25.9904C9.76646 26.5695 8.42898 24.3015 8.31368 23.0952C8.09773 21.5136 8.10423 17.0544 9.69674 11.2632C9.86628 10.6467 10.5721 10.3635 11.1562 10.6237C12.7664 11.3413 14.9191 11.9386 15.5776 10.7904C16.6153 8.98091 13.8481 9.70472 12.1186 7.17139\" stroke-width=\"1.7\" stroke-linecap=\"round\" /><path d=\"M14.3062 8.74206C15.3563 8.13042 17.3163 6.54014 16.7563 5.0722C16.0651 3.26026 15.3738 0.732629 12.6604 1.02294C12.5921 1.03025 12.5241 1.04665 12.459 1.06882C12.016 1.21989 10.8633 1.59492 9.05597 2.13635C6.60585 2.87032 5.90582 2.13635 4.85578 6.90716C3.80573 11.678 -1.44451 28.9263 2.40566 32.2292C5.4858 34.8715 13.2562 35.0427 16.7563 34.7981C20.4898 34.5534 29.3569 34.6513 34.9571 37\" stroke-width=\"1.7\" stroke-linecap=\"round\" />",
    "filled": false
  },
  "ChatBot": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M17.4365 4.5C19.0986 4.50008 20.4998 5.94563 20.5 7.79785V12.2295C20.5 14.5872 19.558 16.1792 18.3506 17.1602C17.1863 18.106 15.815 18.4572 14.8848 18.499L14.8701 18.5H6.56348C4.90163 18.4999 3.5 17.0549 3.5 15.2021V10.5586C3.5 8.32301 4.48111 6.80525 5.68262 5.86523C6.84555 4.95542 8.21228 4.57979 9.13574 4.50293L9.16895 4.5H17.4365ZM9.16406 5.02148C8.29011 5.09422 6.997 5.45248 5.91016 6.30273C4.80345 7.16858 3.92578 8.53577 3.92578 10.5586V15.2021C3.92578 16.7067 5.07721 17.9804 6.56348 17.9805H14.8691C15.7441 17.9412 17.0348 17.6077 18.1172 16.7285C19.22 15.8326 20.0742 14.3942 20.0742 12.2295V7.79785C20.0741 6.29363 18.9229 5.01961 17.4365 5.01953H9.18457L9.16406 5.02148ZM8 10.5C8.82843 10.5 9.5 11.1716 9.5 12C9.5 12.8284 8.82843 13.5 8 13.5C7.17157 13.5 6.5 12.8284 6.5 12C6.5 11.1716 7.17157 10.5 8 10.5ZM12.9336 12.5C12.8722 12.7428 12.7725 12.9532 12.6504 13.1162C12.4495 13.3843 12.2146 13.5 12 13.5C11.7854 13.5 11.5505 13.3843 11.3496 13.1162C11.2275 12.9532 11.1278 12.7428 11.0664 12.5H12.9336ZM16 10.5C16.8284 10.5 17.5 11.1716 17.5 12C17.5 12.8284 16.8284 13.5 16 13.5C15.1716 13.5 14.5 12.8284 14.5 12C14.5 11.1716 15.1716 10.5 16 10.5ZM8 10.8066C7.34088 10.8066 6.80664 11.3409 6.80664 12C6.80664 12.6591 7.34088 13.1934 8 13.1934C8.65912 13.1934 9.19336 12.6591 9.19336 12C9.19336 11.3409 8.65912 10.8066 8 10.8066ZM16 10.8066C15.3409 10.8066 14.8066 11.3409 14.8066 12C14.8066 12.6591 15.3409 13.1934 16 13.1934C16.6591 13.1934 17.1934 12.6591 17.1934 12C17.1934 11.3409 16.6591 10.8066 16 10.8066Z\" />",
    "filled": true
  },
  "Sun": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M12 18.5C15.5899 18.5 18.5 15.5899 18.5 12C18.5 8.41015 15.5899 5.5 12 5.5C8.41015 5.5 5.5 8.41015 5.5 12C5.5 15.5899 8.41015 18.5 12 18.5Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M19.14 19.14L19.01 19.01M19.01 4.99L19.14 4.86L19.01 4.99ZM4.86 19.14L4.99 19.01L4.86 19.14ZM12 2.08V2V2.08ZM12 22V21.92V22ZM2.08 12H2H2.08ZM22 12H21.92H22ZM4.99 4.99L4.86 4.86L4.99 4.99Z\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "Moon": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M2.03009 12.42C2.39009 17.57 6.76009 21.76 11.9901 21.99C15.6801 22.15 18.9801 20.43 20.9601 17.72C21.7801 16.61 21.3401 15.87 19.9701 16.12C19.3001 16.24 18.6101 16.29 17.8901 16.26C13.0001 16.06 9.00009 11.97 8.98009 7.14002C8.97009 5.84002 9.24009 4.61002 9.73009 3.49002C10.2701 2.25002 9.62009 1.66002 8.37009 2.19002C4.41009 3.86002 1.70009 7.85002 2.03009 12.42Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "UserGroups": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M7.44785 16.0511C6.73185 16.0511 6.29919 15.536 6.26855 14.8186C6.26855 13.3582 7.69418 12.8545 9.8422 12.8375C11.994 12.8602 13.4235 13.3639 13.4158 14.8186C13.3813 15.536 12.9512 16.0511 12.2365 16.0511H7.44785Z\" stroke-width=\"1.1\" stroke-miterlimit=\"10\" /><path d=\"M9.84257 10.9859C10.8742 10.9859 11.7106 10.1496 11.7106 9.118C11.7106 8.08632 10.8742 7.25 9.84257 7.25C8.81089 7.25 7.97461 8.08632 7.97461 9.118C7.97461 10.1496 8.81089 10.9859 9.84257 10.9859Z\" stroke-width=\"1.1\" stroke-miterlimit=\"10\" /><path d=\"M5.48783 9.1062C3.70426 9.12028 2.52051 9.5386 2.52051 10.7512C2.54594 11.3469 2.9052 11.7746 3.49972 11.7746H5.80946\" stroke-width=\"1.1\" stroke-miterlimit=\"10\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M13.9534 9.1062C15.737 9.12028 16.9208 9.5386 16.9208 10.7512C16.8954 11.3469 16.5361 11.7746 15.9416 11.7746H13.6318\" stroke-width=\"1.1\" stroke-miterlimit=\"10\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M5.27566 7.05204C6.13227 7.05204 6.8267 6.35762 6.8267 5.501C6.8267 4.64438 6.13227 3.94995 5.27566 3.94995C4.41903 3.94995 3.72461 4.64438 3.72461 5.501C3.72461 6.35762 4.41903 7.05204 5.27566 7.05204Z\" stroke-width=\"1.1\" stroke-miterlimit=\"10\" /><path d=\"M14.1643 7.05204C13.3077 7.05204 12.6133 6.35762 12.6133 5.501C12.6133 4.64438 13.3077 3.94995 14.1643 3.94995C15.021 3.94995 15.7154 4.64438 15.7154 5.501C15.7154 6.35762 15.021 7.05204 14.1643 7.05204Z\" stroke-width=\"1.1\" stroke-miterlimit=\"10\" />",
    "filled": false
  },
  "Database": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M14.7115 4.62817V7.55092C14.7115 8.8644 12.1547 9.92902 9.00063 9.92902C5.84584 9.92902 3.28906 8.8644 3.28906 7.55092V4.62817\" stroke-width=\"1.1\" stroke-linecap=\"round\" /><path d=\"M14.7115 7.40698V10.33C14.7115 11.6427 12.1547 12.7081 9.00063 12.7081C5.84584 12.7081 3.28906 11.6427 3.28906 10.33V7.40698\" stroke-width=\"1.1\" stroke-linecap=\"round\" /><path d=\"M14.7115 10.4495V13.3717C14.7115 14.6852 12.1547 15.7498 9.00063 15.7498C5.84584 15.7498 3.28906 14.6852 3.28906 13.3717V10.4495\" stroke-width=\"1.1\" stroke-linecap=\"round\" /><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M14.7115 4.6281C14.7115 5.94156 12.1547 7.00621 9.00063 7.00621C5.84584 7.00621 3.28906 5.94156 3.28906 4.6281C3.28906 3.31465 5.84584 2.25 9.00063 2.25C12.1547 2.25 14.7115 3.31465 14.7115 4.6281Z\" stroke-width=\"1.1\" stroke-linecap=\"round\" />",
    "filled": false
  },
  "GridPlus": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M13.0367 10.6714V15.4054M10.6699 13.0379H15.4039\" stroke-width=\"1.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M3.76181 2.304C3.02081 2.32725 2.41031 2.89425 2.33156 3.6315C2.22281 4.515 2.22281 5.4075 2.33156 6.291C2.40656 7.02975 3.01931 7.5975 3.76181 7.6155C4.56131 7.689 5.36606 7.689 6.16556 7.6155C6.90806 7.5975 7.52077 7.02975 7.59577 6.291C7.70452 5.4075 7.70452 4.515 7.59577 3.6315C7.52527 2.88975 6.91031 2.319 6.16556 2.304C5.36606 2.232 4.56131 2.232 3.76181 2.304Z\" stroke-width=\"1.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M11.8341 2.304C11.0931 2.32725 10.4826 2.89425 10.4038 3.6315C10.2951 4.515 10.2951 5.4075 10.4038 6.291C10.4788 7.02975 11.0916 7.5975 11.8341 7.6155C12.6336 7.689 13.4383 7.689 14.2378 7.6155C14.9803 7.5975 15.5931 7.02975 15.6673 6.291C15.7768 5.4075 15.7768 4.515 15.6673 3.6315C15.5976 2.8905 14.9818 2.319 14.2378 2.304C13.4383 2.232 12.6336 2.232 11.8341 2.304Z\" stroke-width=\"1.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "GridLayout": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M9 4H5C4.44772 4 4 4.44772 4 5V9C4 9.55228 4.44772 10 5 10H9C9.55228 10 10 9.55228 10 9V5C10 4.44772 9.55228 4 9 4Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M19 4H15C14.4477 4 14 4.44772 14 5V9C14 9.55228 14.4477 10 15 10H19C19.5523 10 20 9.55228 20 9V5C20 4.44772 19.5523 4 19 4Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M9 14H5C4.44772 14 4 14.4477 4 15V19C4 19.5523 4.44772 20 5 20H9C9.55228 20 10 19.5523 10 19V15C10 14.4477 9.55228 14 9 14Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M19 14H15C14.4477 14 14 14.4477 14 15V19C14 19.5523 14.4477 20 15 20H19C19.5523 20 20 19.5523 20 19V15C20 14.4477 19.5523 14 19 14Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "MoreCircle": {
    "viewBox": "0 0 24 24",
    "body": "<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M4.39879 10.0961C5.70133 10.0961 6.75754 11.152 6.75754 12.4548C6.75754 13.7573 5.70133 14.8136 4.39879 14.8136C3.09599 14.8136 2.04004 13.7573 2.04004 12.4548C2.04004 11.1522 3.09625 10.0961 4.39879 10.0961Z\" stroke-width=\"1.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M12.2611 10.0961C13.5636 10.0961 14.6198 11.152 14.6198 12.4548C14.6198 13.7573 13.5636 14.8136 12.2611 14.8136C10.9583 14.8136 9.90234 13.7573 9.90234 12.4548C9.90234 11.1522 10.9586 10.0961 12.2611 10.0961Z\" stroke-width=\"1.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M8.33043 2.23352C9.63297 2.23352 10.6892 3.28947 10.6892 4.59227C10.6892 5.89481 9.63297 6.95104 8.33043 6.95104C7.02762 6.95104 5.97168 5.89481 5.97168 4.59227C5.97168 3.28973 7.02789 2.23352 8.33043 2.23352Z\" stroke-width=\"1.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "Stars": {
    "viewBox": "0 0 24 24",
    "body": "<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M13.2579 3.72178L13.7257 6.00394C13.7722 6.22898 13.9268 6.41681 14.1383 6.50656L16.3044 7.43473C16.6568 7.58053 16.8237 7.98479 16.6779 8.33716C16.618 8.48116 16.5109 8.60126 16.3744 8.67686L14.3254 9.80578C14.1241 9.91543 13.9914 10.1178 13.9715 10.3463L13.7649 12.6597C13.7255 13.0447 13.3813 13.3245 12.9963 13.2851C12.8446 13.2692 12.7026 13.2046 12.591 13.1009L10.8577 11.5182C10.6869 11.3626 10.4516 11.2996 10.2258 11.3489L7.9321 11.8531C7.55522 11.9399 7.17958 11.7046 7.0928 11.3278C7.05892 11.1787 7.07398 11.0234 7.13664 10.8843L8.11458 8.77693C8.21092 8.56951 8.19715 8.3279 8.07824 8.13251L6.86662 6.12984C6.67014 5.80323 6.77495 5.37905 7.10169 5.18202C7.23545 5.10154 7.393 5.06877 7.54816 5.08908L9.88815 5.36833C10.1162 5.39637 10.344 5.31098 10.4974 5.13952L12.0454 3.3969C12.3087 3.10846 12.7557 3.08832 13.0441 3.35159C13.152 3.44955 13.2265 3.57877 13.2579 3.72178Z\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M9.58321 11.4944C9.50468 11.6661 9.51679 11.8655 9.61583 12.0263L10.6215 13.6591C10.6863 13.767 10.7137 13.893 10.7003 14.0184C10.6657 14.3358 10.3806 14.565 10.0631 14.5304L8.13399 14.3391C7.94415 14.3205 7.75743 14.3949 7.63242 14.539L6.36468 16.0043C6.28326 16.1001 6.17304 16.1668 6.05027 16.1945C5.73844 16.264 5.4292 16.0681 5.35963 15.7563L4.96633 13.8797C4.92791 13.6944 4.79949 13.5413 4.62394 13.4709L2.83493 12.7437C2.71566 12.695 2.61618 12.6069 2.5532 12.4947C2.39957 12.2199 2.49719 11.8724 2.77196 11.7187L4.45787 10.7481C4.62259 10.6541 4.73111 10.4851 4.7475 10.2961L4.91007 8.37999C4.92193 8.25974 4.97058 8.14653 5.04945 8.0558C5.26042 7.81208 5.62885 7.78532 5.87259 7.99627L7.31031 9.27505C7.45266 9.40069 7.64763 9.44866 7.83188 9.40362\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "Brain": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M9.51789 22C9.02789 20.4023 8.28872 19.2112 7.30039 18.4265C5.81789 17.25 3.46239 17.9815 2.59239 16.7675C1.72239 15.5535 3.20189 13.3215 3.72089 12.0045C4.23989 10.6875 1.73089 10.222 2.02389 9.848C2.21889 9.59867 3.48706 8.87933 5.82839 7.69C6.49339 3.89667 8.95022 2 13.1989 2C19.5719 2 21.9999 7.403 21.9999 10.84C21.9999 14.276 19.0599 17.978 14.8719 18.7765C14.4976 19.3218 15.0376 20.3963 16.4919 22\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M9.7501 7.25006C9.4231 8.51706 9.52027 9.40689 10.0416 9.91956C10.5626 10.4319 11.4506 10.7669 12.7056 10.9246C12.4206 12.5589 12.7678 13.3256 13.7471 13.2246C14.7261 13.1239 15.3144 12.7172 15.5121 12.0046C17.0421 12.4346 17.8714 12.0746 18.0001 10.9246C18.1926 9.19956 17.2626 7.82406 16.8811 7.82406C16.4996 7.82406 15.5121 7.77756 15.5121 7.25006C15.5121 6.72256 14.3581 6.42506 13.3166 6.42506C12.2751 6.42506 12.9016 5.72256 11.4716 6.00006C10.5183 6.18506 9.94444 6.60173 9.7501 7.25006Z\" stroke-width=\"1.5\" stroke-linejoin=\"round\" /><path d=\"M15.25 12.75C14.7415 13.0655 14.044 13.59 13.75 14C13.0155 15.025 12.42 15.649 12.29 16.304\" stroke-width=\"1.5\" stroke-linecap=\"round\" />",
    "filled": false
  },
  "Syringe": {
    "viewBox": "0 0 24 24",
    "body": "<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M8.19135 4.39663C9.03495 3.59992 10.158 3.53583 11.0001 4.33046L13.4155 6.6117C14.2591 7.4091 14.189 8.46771 13.3455 9.26437L9.78075 12.6311C8.3577 13.9751 6.04998 13.9751 4.62701 12.6312C3.20403 11.2873 3.20362 9.10726 4.6266 7.76334L8.19135 4.39663Z\" stroke=\"#E3772A\" stroke-width=\"1.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M4.62674 12.631L2.25 14.8751\" stroke=\"#E3772A\" stroke-width=\"1.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M12.9863 2.125L15.7498 4.73497\" stroke-width=\"1.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M14.3688 3.43098L12.208 5.47169\" stroke-width=\"1.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M9.13184 10.4922L10.5883 11.8678\" stroke-width=\"1.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M10.1748 8.16241L12.3443 10.2114\" stroke-width=\"1.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "ManualGearBox": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M5 8C6.10457 8 7 7.10457 7 6C7 4.89543 6.10457 4 5 4C3.89543 4 3 4.89543 3 6C3 7.10457 3.89543 8 5 8Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M12 8C13.1046 8 14 7.10457 14 6C14 4.89543 13.1046 4 12 4C10.8954 4 10 4.89543 10 6C10 7.10457 10.8954 8 12 8Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M19 8C20.1046 8 21 7.10457 21 6C21 4.89543 20.1046 4 19 4C17.8954 4 17 4.89543 17 6C17 7.10457 17.8954 8 19 8Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M5 20C6.10457 20 7 19.1046 7 18C7 16.8954 6.10457 16 5 16C3.89543 16 3 16.8954 3 18C3 19.1046 3.89543 20 5 20Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M12 20C13.1046 20 14 19.1046 14 18C14 16.8954 13.1046 16 12 16C10.8954 16 10 16.8954 10 18C10 19.1046 10.8954 20 12 20Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M19 8V10C19 10.5304 18.7893 11.0391 18.4142 11.4142C18.0391 11.7893 17.5304 12 17 12H5M5 8V16V8ZM12 8V16V8Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "Weight": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M8.17665 9.34082H16.8227C18.3767 9.34082 19.6877 10.4958 19.8857 12.0368L20.6507 18.0208C20.8867 19.8668 19.4487 21.4998 17.5877 21.4998H7.41065C5.55065 21.4998 4.11265 19.8668 4.34865 18.0208L5.11365 12.0368C5.31065 10.4958 6.62265 9.34082 8.17665 9.34082Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M19.6322 3.5L18.4832 5.048C18.0002 5.698 17.2382 6.082 16.4282 6.082H8.57019C7.76119 6.082 6.99919 5.698 6.51619 5.048L5.36719 3.5\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M10.5427 9.34103L9.76367 6.08203\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M14.457 9.34103L15.236 6.08203\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M15.6619 15.4198C15.6619 13.6738 14.2459 12.2578 12.4999 12.2578C10.7539 12.2578 9.33789 13.6738 9.33789 15.4198C9.33789 17.1658 10.7539 18.5818 12.4999 18.5818C14.2459 18.5818 15.6619 17.1658 15.6619 15.4198Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M12.5 14.7578V12.2588\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "Oxygen": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M15.4249 12.5989C17.9761 12.5989 20.0442 10.5308 20.0442 7.97965C20.0442 5.42848 17.9761 3.36035 15.4249 3.36035C12.8738 3.36035 10.8057 5.42848 10.8057 7.97965C10.8057 10.5308 12.8738 12.5989 15.4249 12.5989Z\" stroke-width=\"1.44\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M6.5627 17.1872C8.41175 17.1872 9.91069 15.6883 9.91069 13.8392C9.91069 11.9902 8.41175 10.4912 6.5627 10.4912C4.71367 10.4912 3.21472 11.9902 3.21472 13.8392C3.21472 15.6883 4.71367 17.1872 6.5627 17.1872Z\" stroke-width=\"1.44\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M15.2044 20.6402C16.6956 20.6402 17.9044 19.4314 17.9044 17.9402C17.9044 16.4491 16.6956 15.2402 15.2044 15.2402C13.7132 15.2402 12.5044 16.4491 12.5044 17.9402C12.5044 19.4314 13.7132 20.6402 15.2044 20.6402Z\" stroke-width=\"1.44\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "Dumbbells": {
    "viewBox": "0 0 24 24",
    "body": "<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M10.3346 16.0813C10.103 16.0832 9.89968 15.9178 9.86855 15.6882C9.82087 15.3311 9.67007 14.831 9.19917 14.5197C8.57163 14.1033 6.25508 14.1918 5.74526 14.5314C5.38528 14.7483 5.00681 15.1609 5.02821 17.2887C5.05059 19.4174 5.43782 19.8212 5.80169 20.0314C6.31929 20.3602 8.63584 20.4011 9.2556 19.972C9.71969 19.6509 9.85979 19.1479 9.90065 18.7899C9.92692 18.5603 10.1264 18.39 10.3579 18.3881L15.6935 18.3326C15.925 18.3307 16.1274 18.4961 16.1585 18.7257C16.2072 19.0827 16.358 19.5828 16.8279 19.8942C17.4564 20.3106 19.772 20.222 20.2828 19.8825C20.6428 19.6655 21.0213 19.254 20.9999 17.1252C20.9775 14.9964 20.5902 14.5927 20.2264 14.3825C19.7088 14.0537 17.3922 14.0128 16.7725 14.4419C16.3084 14.7629 16.1683 15.2659 16.1274 15.624C16.1011 15.8536 15.9017 16.0239 15.6701 16.0258L10.3346 16.0813Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M8.54758 6.04083C8.31797 6.00775 8.14284 5.81316 8.14674 5.5816C8.15257 5.22162 8.0796 4.70499 7.66222 4.32555C7.10375 3.81963 4.8018 3.55596 4.24528 3.81476C3.85708 3.9753 3.42024 4.32458 3.1196 6.43195C2.81896 8.53932 3.141 8.99757 3.46986 9.26026C3.93103 9.66403 6.21547 10.0542 6.89263 9.72337C7.39953 9.47625 7.61454 9.00049 7.70892 8.65315C7.77021 8.43035 7.99301 8.29122 8.22165 8.3243L13.5037 9.07735C13.7333 9.10945 13.9084 9.30404 13.9045 9.53657C13.8987 9.89656 13.9726 10.4132 14.39 10.7926C14.9475 11.2986 17.2505 11.5622 17.806 11.3034C18.1952 11.1429 18.632 10.7936 18.9317 8.68623C19.2323 6.57789 18.9103 6.12061 18.5824 5.85889C18.1212 5.45415 15.8368 5.06401 15.1596 5.39383C14.6527 5.64193 14.4377 6.11672 14.3424 6.46503C14.282 6.6888 14.0592 6.82598 13.8296 6.7929L8.54758 6.04083Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "Message_2": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M7.5 13.0667H14.25M12 21L8.625 17.6H6.375C5.47989 17.6 4.62145 17.2418 3.98851 16.6042C3.35558 15.9665 3 15.1017 3 14.2V7.4C3 6.49826 3.35558 5.63346 3.98851 4.99584C4.62145 4.35821 5.47989 4 6.375 4H17.625C18.5201 4 19.3786 4.35821 20.0115 4.99584C20.6444 5.63346 21 6.49826 21 7.4V14.2C21 15.1017 20.6444 15.9665 20.0115 16.6042C19.3786 17.2418 18.5201 17.6 17.625 17.6H15.375L12 21ZM7.5 8.53333H16.5H7.5Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "Bill": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M10.2268 20.5903L8.10183 19.7224C7.63967 19.5337 7.11913 19.5492 6.66962 19.7643L5.91654 20.1243C5.12357 20.5047 4.20704 19.9258 4.20801 19.0482L4.21677 6.89188C4.21677 4.48962 5.5546 3 7.95297 3H15.1928C17.598 3 18.9057 4.48962 18.9057 6.89188V11.0854\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M13.6139 8.90625H8.75781M11.9949 12.6784H8.75781\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M15.185 20.8467L14.3511 20.9868C13.7401 21.089 13.2011 20.5801 13.2672 19.9642L13.3606 19.1031C13.4054 18.6887 13.5796 18.2975 13.8578 17.9862L17.0385 14.4728C17.4675 14.0087 18.1924 13.9804 18.6565 14.4105L19.4232 15.1208C19.8873 15.5498 19.9155 16.2747 19.4865 16.7388L16.3457 20.2075C16.0421 20.5461 15.6335 20.7718 15.185 20.8467Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "TimelineDownload": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M12.75 6.352c1.74.01 2.682.087 3.297.701.703.703.703 1.835.703 4.097v.8c0 2.263 0 3.394-.703 4.098-.703.702-1.835.702-4.097.702h-6.4c-2.262 0-3.394 0-4.097-.702C.75 15.344.75 14.213.75 11.95v-.8c0-2.262 0-3.394.703-4.097.615-.614 1.557-.692 3.297-.701\" stroke-width=\"1.5\" stroke-linecap=\"round\" /><path d=\"M8.75.75v10.4m0 0l-2.4-2.8m2.4 2.8l2.4-2.8\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "FileDownload": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M14 3V7C14 7.26522 14.1054 7.51957 14.2929 7.70711C14.4804 7.89464 14.7348 8 15 8H19\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M17 21H7C6.46957 21 5.96086 20.7893 5.58579 20.4142C5.21071 20.0391 5 19.5304 5 19V5C5 4.46957 5.21071 3.96086 5.58579 3.58579C5.96086 3.21071 6.46957 3 7 3H14L19 8V19C19 19.5304 18.7893 20.0391 18.4142 20.4142C18.0391 20.7893 17.5304 21 17 21Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M12 11V17\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M9 14L12 17L15 14\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "CircleCheck": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M9 12L11 14L15 10\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "DangerTriangle": {
    "viewBox": "0 0 24 24",
    "body": "<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M2.81403 17.9368H17.197C18.779 17.9368 19.772 16.2268 18.986 14.8528L11.8 2.28781C11.009 0.904811 9.01503 0.903811 8.22303 2.28681L1.02503 14.8518C0.23903 16.2258 1.23103 17.9368 2.81403 17.9368Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M10.0025 10.9148V7.81482\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M9.99506 14H10.0051\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "AiSparkleRounded": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M10.1433 5.52993C10.5819 4.24638 12.3554 4.2075 12.8754 5.41331L12.9194 5.53067L13.5113 7.26163C13.647 7.6586 13.8662 8.02187 14.1542 8.32692C14.4421 8.63198 14.7922 8.87173 15.1807 9.03L15.3399 9.08941L17.0708 9.68058C18.3544 10.1192 18.3932 11.8927 17.1882 12.4127L17.0708 12.4567L15.3399 13.0486C14.9427 13.1842 14.5793 13.4033 14.2742 13.6913C13.969 13.9793 13.7291 14.3294 13.5708 14.718L13.5113 14.8764L12.9202 16.6081C12.4816 17.8917 10.7081 17.9305 10.1888 16.7255L10.1433 16.6081L9.55213 14.8771C9.41657 14.48 9.19741 14.1166 8.90943 13.8114C8.62145 13.5063 8.27135 13.2664 7.88277 13.108L7.72435 13.0486L5.99338 12.4575C4.70909 12.0188 4.67022 10.2453 5.87603 9.72605L5.99338 9.68058L7.72435 9.08941C8.12132 8.95376 8.48458 8.73456 8.78964 8.44659C9.0947 8.15861 9.33444 7.80856 9.49272 7.42006L9.55213 7.26163L10.1433 5.52993ZM17.3994 3.00096C17.5366 3.00096 17.6711 3.03945 17.7875 3.11206C17.904 3.18467 17.9977 3.28848 18.0581 3.4117L18.0933 3.49752L18.35 4.25005L19.1032 4.50676C19.2407 4.55347 19.3613 4.63996 19.4496 4.75526C19.5379 4.87056 19.59 5.00948 19.5993 5.15442C19.6085 5.29935 19.5746 5.44377 19.5017 5.56938C19.4288 5.69499 19.3202 5.79613 19.1898 5.85999L19.1032 5.8952L18.3507 6.15191L18.094 6.90517C18.0472 7.04264 17.9606 7.16313 17.8453 7.25136C17.73 7.33959 17.591 7.39159 17.4461 7.40078C17.3012 7.40997 17.1568 7.37594 17.0312 7.30298C16.9056 7.23003 16.8046 7.12144 16.7408 6.99098L16.7056 6.90517L16.4488 6.15264L15.6956 5.89593C15.5581 5.84921 15.4375 5.76272 15.3492 5.64742C15.2609 5.53212 15.2088 5.3932 15.1996 5.24827C15.1903 5.10333 15.2243 4.95891 15.2972 4.8333C15.3701 4.70769 15.4786 4.60655 15.609 4.5427L15.6956 4.50749L16.4481 4.25078L16.7048 3.49752C16.7543 3.3526 16.8479 3.2268 16.9724 3.13775C17.097 3.0487 17.2463 3.00087 17.3994 3.00096Z\" />",
    "filled": true
  },
  "MicrochipAI": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M7.92843 3.42871C8.22307 3.42871 8.46415 3.66978 8.46415 3.96443V5.57157H10.607V3.96443C10.607 3.66978 10.8481 3.42871 11.1427 3.42871C11.4374 3.42871 11.6784 3.66978 11.6784 3.96443V5.57157H13.8213V3.96443C13.8213 3.66978 14.0624 3.42871 14.357 3.42871C14.6516 3.42871 14.8927 3.66978 14.8927 3.96443V5.57157H15.4284C16.6104 5.57157 17.5713 6.53251 17.5713 7.71443V8.25014H19.1784C19.4731 8.25014 19.7141 8.49121 19.7141 8.78585C19.7141 9.0805 19.4731 9.32157 19.1784 9.32157H17.5713V11.4644H19.1784C19.4731 11.4644 19.7141 11.7055 19.7141 12.0001C19.7141 12.2948 19.4731 12.5359 19.1784 12.5359H17.5713V14.6787H19.1784C19.4731 14.6787 19.7141 14.9198 19.7141 15.2144C19.7141 15.5091 19.4731 15.7501 19.1784 15.7501H17.5713V16.2859C17.5713 17.4678 16.6104 18.4287 15.4284 18.4287H14.8927V20.0359C14.8927 20.3305 14.6516 20.5716 14.357 20.5716C14.0624 20.5716 13.8213 20.3305 13.8213 20.0359V18.4287H11.6784V20.0359C11.6784 20.3305 11.4374 20.5716 11.1427 20.5716C10.8481 20.5716 10.607 20.3305 10.607 20.0359V18.4287H8.46415V20.0359C8.46415 20.3305 8.22307 20.5716 7.92843 20.5716C7.63379 20.5716 7.39272 20.3305 7.39272 20.0359V18.4287H6.857C5.67508 18.4287 4.71415 17.4678 4.71415 16.2859V15.7501H3.107C2.81236 15.7501 2.57129 15.5091 2.57129 15.2144C2.57129 14.9198 2.81236 14.6787 3.107 14.6787H4.71415V12.5359H3.107C2.81236 12.5359 2.57129 12.2948 2.57129 12.0001C2.57129 11.7055 2.81236 11.4644 3.107 11.4644H4.71415V9.32157H3.107C2.81236 9.32157 2.57129 9.0805 2.57129 8.78585C2.57129 8.49121 2.81236 8.25014 3.107 8.25014H4.71415V7.71443C4.71415 6.53251 5.67508 5.57157 6.857 5.57157H7.39272V3.96443C7.39272 3.66978 7.63379 3.42871 7.92843 3.42871ZM6.857 6.643C6.26437 6.643 5.78557 7.12179 5.78557 7.71443V16.2859C5.78557 16.8785 6.26437 17.3573 6.857 17.3573H15.4284C16.0211 17.3573 16.4999 16.8785 16.4999 16.2859V7.71443C16.4999 7.12179 16.0211 6.643 15.4284 6.643H6.857ZM10.0278 9.643L11.9028 13.9287C12.0199 14.1999 11.8994 14.5146 11.6282 14.6352C11.357 14.7557 11.0423 14.6285 10.9217 14.3606L10.5903 13.6073H8.47754L8.14941 14.3573C8.03223 14.6285 7.71415 14.7524 7.44294 14.6318C7.17174 14.5113 7.04785 14.1966 7.16839 13.9254L9.04339 9.63965C9.12709 9.44545 9.32129 9.31822 9.53557 9.31822C9.74986 9.31822 9.94071 9.44545 10.0278 9.63965V9.643ZM9.53557 11.1932L8.94964 12.5359H10.1249L9.53557 11.1932ZM14.357 9.85728V14.143C14.357 14.4376 14.1159 14.6787 13.8213 14.6787C13.5266 14.6787 13.2856 14.4376 13.2856 14.143V9.85728C13.2856 9.56264 13.5266 9.32157 13.8213 9.32157C14.1159 9.32157 14.357 9.56264 14.357 9.85728Z\" />",
    "filled": true
  },
  "CreditCard": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M2 8.505h20M6 16.505h2M10.5 16.505h4\" /><path d=\"M6.44 3.505h11.11c3.56 0 4.45.88 4.45 4.39v8.21c0 3.51-.89 4.39-4.44 4.39H6.44c-3.55.01-4.44-.87-4.44-4.38v-8.22c0-3.51.89-4.39 4.44-4.39z\" />",
    "filled": true
  },
  "FingerPrint": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M19.6966 5.95997C19.5741 5.95997 19.4518 5.91072 19.3622 5.81312C15.2784 1.36567 9.22646 2.95248 9.16552 2.96987C8.92639 3.03726 8.67409 2.89352 8.60795 2.6509C8.54184 2.40921 8.68467 2.15946 8.92692 2.09332C9.19608 2.02008 15.578 0.349059 20.0311 5.19842C20.2011 5.38335 20.1886 5.67082 20.004 5.84018C19.9165 5.92038 19.8066 5.95997 19.6966 5.95997Z\" /><path d=\"M21.6637 12.4766C21.508 12.4766 21.3568 12.3967 21.272 12.253C19.2549 8.83439 16.7314 6.7147 13.772 5.95392C9.4234 4.83403 5.57355 7.0725 5.53559 7.09556C5.31952 7.22374 5.04101 7.15232 4.91341 6.93626C4.78524 6.72074 4.85628 6.44262 5.0718 6.31442C5.24081 6.21371 9.27189 3.86482 13.987 5.07129C17.1931 5.89179 19.9073 8.15276 22.0546 11.7913C22.1819 12.0074 22.1101 12.2859 21.894 12.4131C21.8217 12.4556 21.7422 12.4761 21.6639 12.4761L21.6637 12.4766Z\" /><path d=\"M19.6968 19.5373C19.68 19.5373 19.6632 19.5364 19.6463 19.5346C19.3971 19.5065 19.2175 19.2822 19.2449 19.033C20.0601 11.6957 14.8861 9.64445 14.8338 9.6243C14.8166 9.61807 14.7995 9.61001 14.7832 9.60159C8.88355 6.49575 4.48995 11.4156 4.44636 11.4652C4.28175 11.6548 3.99482 11.6742 3.80586 11.5088C3.6169 11.3442 3.59749 11.0573 3.76246 10.8683C3.8108 10.8134 8.67121 5.37176 15.1878 8.78825C15.6556 8.98472 21.0054 11.4147 20.1481 19.1331C20.1225 19.3655 19.9256 19.5372 19.6971 19.5372L19.6968 19.5373Z\" /><path d=\"M16.3389 22.4634C16.294 22.4634 16.2485 22.4568 16.2036 22.4425C15.9641 22.368 15.8306 22.1139 15.9046 21.8744C15.9189 21.8288 17.2942 17.3026 15.5981 14.2764C14.8982 13.0274 13.754 12.1941 12.1967 11.7993C12.1802 11.7953 9.77516 11.2516 7.81977 12.5094C6.59258 13.2984 5.78309 14.636 5.4132 16.4855C5.36395 16.7312 5.12664 16.8922 4.87873 16.8417C4.63301 16.7924 4.47334 16.5534 4.52259 16.3072C4.94355 14.2037 5.89003 12.6669 7.33617 11.7403C9.62208 10.2755 12.2998 10.8905 12.4137 10.9171C14.2299 11.3775 15.5662 12.3585 16.3924 13.8355C18.2782 17.2057 16.834 21.9448 16.772 22.1445C16.7115 22.3388 16.5324 22.4635 16.3391 22.4635L16.3389 22.4634Z\" /><path d=\"M12.7393 23.5668C12.6679 23.5668 12.5952 23.5499 12.5278 23.5144C12.3061 23.3974 12.2209 23.1224 12.3379 22.9006C13.2738 21.128 13.5008 19.4701 13.5264 18.3915C13.5548 17.2068 13.0612 16.0809 12.207 15.3792C11.4645 14.7702 10.7391 14.628 9.98994 14.9436C9.16724 15.291 8.59063 16.1402 8.52018 17.1079C8.37168 19.1609 7.65665 20.5739 7.62646 20.6334C7.51257 20.8561 7.24065 20.9434 7.01582 20.8299C6.7928 20.716 6.70454 20.4423 6.81806 20.2193C6.82465 20.2064 7.4798 18.9011 7.61456 17.0424C7.70904 15.7376 8.50298 14.5853 9.63698 14.1072C10.3745 13.795 11.5206 13.641 12.7837 14.677C13.8521 15.5547 14.4695 16.9514 14.4349 18.4127C14.4065 19.589 14.1595 21.3957 13.1416 23.3248C13.06 23.4793 12.9025 23.567 12.7394 23.567L12.7393 23.5668Z\" /><path d=\"M9.62133 22.9442C9.49535 22.9442 9.36993 22.8918 9.28021 22.7898C9.11431 22.6014 9.13299 22.3143 9.32141 22.1489C10.0593 21.5 10.4878 19.7807 10.4971 17.431C10.498 17.1808 10.7011 16.9785 10.9512 16.9785H10.9531C11.2041 16.9794 11.4062 17.1834 11.4055 17.4344C11.3993 18.9682 11.1988 21.7085 9.92107 22.8312C9.8352 22.907 9.72771 22.9443 9.62133 22.9443L9.62133 22.9442Z\" />",
    "filled": true
  },
  "TextSize": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M3 7V5H16V7M10 5V19M12 19H8M15 13V12H21V13M18 12V19M17 19H19\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "Tools": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M13.7826 15.1717L15.9036 13.0507L21.8996 19.0467L19.7786 21.1677L13.7826 15.1717ZM17.4996 9.99966C19.4296 9.99966 20.9996 8.42966 20.9996 6.49966C20.9996 5.91966 20.8396 5.37966 20.5896 4.89966L17.8896 7.59966L16.3996 6.10966L19.0996 3.40966C18.6196 3.15966 18.0796 2.99966 17.4996 2.99966C15.5696 2.99966 13.9996 4.56966 13.9996 6.49966C13.9996 6.90966 14.0796 7.29966 14.2096 7.65966L12.3596 9.50967L10.5796 7.72966L11.2896 7.01966L9.87961 5.60966L11.9996 3.48966C11.4371 2.92786 10.6746 2.6123 9.87961 2.6123C9.08461 2.6123 8.32211 2.92786 7.75961 3.48966L4.21961 7.02966L5.62961 8.43966H2.80961L2.09961 9.14966L5.63961 12.6897L6.34961 11.9797V9.14966L7.75961 10.5597L8.46961 9.84967L10.2496 11.6297L2.83961 19.0397L4.95961 21.1597L16.3396 9.78966C16.6996 9.91966 17.0896 9.99966 17.4996 9.99966Z\" />",
    "filled": true
  },
  "FaceID": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M7 3H5C4.46957 3 3.96086 3.21071 3.58579 3.58579C3.21071 3.96086 3 4.46957 3 5V7M17 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V7M16 8V10M8 8V10M9 16C9 16 10 17 12 17C14 17 15 16 15 16M12 8V13H11M7 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V17M17 21H19C19.5304 21 20.0391 20.7893 20.4142 20.4142C20.7893 20.0391 21 19.5304 21 19V17\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "RecordMic": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M11 17.5C11 18.596 11.271 19.629 11.75 20.535V21.25C11.7499 21.44 11.6778 21.6229 11.548 21.7618C11.4183 21.9006 11.2407 21.9851 11.0511 21.998C10.8615 22.011 10.6741 21.9515 10.5267 21.8316C10.3793 21.7117 10.2829 21.5402 10.257 21.352L10.25 21.25V18.982C8.59151 18.8588 7.03687 18.1278 5.88421 16.929C4.73155 15.7302 4.06201 14.148 4.004 12.486L4 12.25V11.75C4.00006 11.56 4.07224 11.3771 4.20197 11.2382C4.3317 11.0994 4.5093 11.0149 4.69888 11.002C4.88846 10.989 5.07589 11.0485 5.2233 11.1684C5.37071 11.2883 5.4671 11.4597 5.493 11.648L5.5 11.75V12.25C5.49989 13.6051 6.02372 14.9077 6.96194 15.8854C7.90015 16.8632 9.18008 17.4402 10.534 17.496L10.75 17.5H11ZM15 6V11.498C14.4504 11.7274 13.9349 12.0312 13.468 12.401C13.4893 12.271 13.5 12.1373 13.5 12V6C13.5 5.33696 13.2366 4.70107 12.7678 4.23223C12.2989 3.76339 11.663 3.5 11 3.5C10.337 3.5 9.70107 3.76339 9.23223 4.23223C8.76339 4.70107 8.5 5.33696 8.5 6V12C8.49993 12.3973 8.59453 12.7889 8.77598 13.1423C8.95742 13.4957 9.22048 13.8008 9.54336 14.0323C9.86623 14.2637 10.2396 14.4149 10.6326 14.4733C11.0256 14.5317 11.4268 14.4956 11.803 14.368C11.5214 14.88 11.3102 15.4276 11.175 15.996L11 16C9.93913 16 8.92172 15.5786 8.17157 14.8284C7.42143 14.0783 7 13.0609 7 12V6C7 4.93913 7.42143 3.92172 8.17157 3.17157C8.92172 2.42143 9.93913 2 11 2C12.0609 2 13.0783 2.42143 13.8284 3.17157C14.5786 3.92172 15 4.93913 15 6ZM20 17.5C20 18.163 19.7366 18.7989 19.2678 19.2678C18.7989 19.7366 18.163 20 17.5 20C16.837 20 16.2011 19.7366 15.7322 19.2678C15.2634 18.7989 15 18.163 15 17.5C15 16.837 15.2634 16.2011 15.7322 15.7322C16.2011 15.2634 16.837 15 17.5 15C18.163 15 18.7989 15.2634 19.2678 15.7322C19.7366 16.2011 20 16.837 20 17.5ZM23 17.5C23 18.9587 22.4205 20.3576 21.3891 21.3891C20.3576 22.4205 18.9587 23 17.5 23C16.0413 23 14.6424 22.4205 13.6109 21.3891C12.5795 20.3576 12 18.9587 12 17.5C12 16.0413 12.5795 14.6424 13.6109 13.6109C14.6424 12.5795 16.0413 12 17.5 12C18.9587 12 20.3576 12.5795 21.3891 13.6109C22.4205 14.6424 23 16.0413 23 17.5ZM13.5 17.5C13.5 18.5609 13.9214 19.5783 14.6716 20.3284C15.4217 21.0786 16.4391 21.5 17.5 21.5C18.5609 21.5 19.5783 21.0786 20.3284 20.3284C21.0786 19.5783 21.5 18.5609 21.5 17.5C21.5 16.4391 21.0786 15.4217 20.3284 14.6716C19.5783 13.9214 18.5609 13.5 17.5 13.5C16.4391 13.5 15.4217 13.9214 14.6716 14.6716C13.9214 15.4217 13.5 16.4391 13.5 17.5Z\" />",
    "filled": true
  },
  "Microphone": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M15 5C15 3.34315 13.6569 2 12 2C10.3431 2 9 3.34315 9 5V10C9 11.6569 10.3431 13 12 13C13.6569 13 15 11.6569 15 10V5Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M5 10C5 11.8565 5.7375 13.637 7.05025 14.9497C8.36301 16.2625 10.1435 17 12 17C13.8565 17 15.637 16.2625 16.9497 14.9497C18.2625 13.637 19 11.8565 19 10M8 21H16M12 17V21\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "AiRecordMic": {
    "viewBox": "0 0 24 24",
    "body": "<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M19.9459 1.67705C19.8786 1.4795 19.7511 1.30798 19.5814 1.18652C19.4116 1.06506 19.2082 0.999756 18.9994 0.999756C18.7907 0.999756 18.5872 1.06506 18.4175 1.18652C18.2478 1.30798 18.1203 1.4795 18.0529 1.67705L17.9239 2.05505C17.7758 2.48891 17.5303 2.88306 17.2061 3.20723C16.8819 3.53139 16.4878 3.77695 16.0539 3.92505L15.6769 4.05405C15.4797 4.12162 15.3086 4.24913 15.1874 4.41875C15.0662 4.58836 15.0011 4.7916 15.0011 5.00005C15.0011 5.2085 15.0662 5.41174 15.1874 5.58136C15.3086 5.75097 15.4797 5.87848 15.6769 5.94605L16.0549 6.07605C16.4887 6.22405 16.8828 6.46946 17.2069 6.79344C17.5311 7.11743 17.7767 7.51138 17.9249 7.94505L18.0529 8.32305C18.1203 8.5206 18.2478 8.69213 18.4175 8.81358C18.5872 8.93504 18.7907 9.00035 18.9994 9.00035C19.2082 9.00035 19.4116 8.93504 19.5814 8.81358C19.7511 8.69213 19.8786 8.5206 19.9459 8.32305L20.0759 7.94505C20.2239 7.5113 20.4693 7.11722 20.7933 6.79306C21.1173 6.4689 21.5113 6.22328 21.9449 6.07505L22.3229 5.94605C22.5201 5.87848 22.6913 5.75097 22.8125 5.58136C22.9336 5.41174 22.9988 5.2085 22.9988 5.00005C22.9988 4.7916 22.9336 4.58836 22.8125 4.41875C22.6913 4.24913 22.5201 4.12162 22.3229 4.05405L21.9449 3.92405C21.5112 3.77606 21.1171 3.53065 20.7929 3.20666C20.4688 2.88268 20.2232 2.48873 20.0749 2.05505L19.9459 1.67705ZM18.1959 5.00005C18.4946 4.76339 18.7626 4.49539 18.9999 4.19605C19.2366 4.49472 19.5046 4.76272 19.8039 5.00005C19.5062 5.23661 19.2365 5.50635 18.9999 5.80405C18.7634 5.50635 18.4936 5.23661 18.1959 5.00005ZM11.9999 2.00005C10.6739 2.00005 9.40209 2.52684 8.4644 3.46452C7.52672 4.4022 6.99994 5.67397 6.99994 7.00005V12.0001C6.99994 13.3261 7.52672 14.5979 8.4644 15.5356C9.40209 16.4733 10.6739 17.0001 11.9999 17.0001C13.326 17.0001 14.5978 16.4733 15.5355 15.5356C16.4732 14.5979 16.9999 13.3261 16.9999 12.0001V10.0001C16.9999 9.73484 16.8946 9.48048 16.707 9.29295C16.5195 9.10541 16.2652 9.00005 15.9999 9.00005C15.7347 9.00005 15.4804 9.10541 15.2928 9.29295C15.1053 9.48048 14.9999 9.73484 14.9999 10.0001V12.0001C14.9999 12.7957 14.6839 13.5588 14.1213 14.1214C13.5586 14.684 12.7956 15.0001 11.9999 15.0001C11.2043 15.0001 10.4412 14.684 9.87862 14.1214C9.31601 13.5588 8.99994 12.7957 8.99994 12.0001V7.00005C8.99974 6.54209 9.1044 6.09017 9.30588 5.67891C9.50737 5.26766 9.80033 4.90799 10.1623 4.62747C10.5243 4.34695 10.9457 4.15303 11.3942 4.06057C11.8428 3.96811 12.3065 3.97956 12.7499 4.09405C12.8781 4.13015 13.0122 4.1403 13.1443 4.12388C13.2765 4.10746 13.404 4.06482 13.5195 3.99846C13.6349 3.93209 13.7359 3.84334 13.8166 3.73741C13.8973 3.63147 13.956 3.51049 13.9893 3.38157C14.0226 3.25264 14.0298 3.11836 14.0105 2.98661C13.9912 2.85485 13.9458 2.72828 13.8769 2.61432C13.8081 2.50035 13.7171 2.40129 13.6095 2.32294C13.5018 2.24459 13.3796 2.18853 13.2499 2.15805C12.8416 2.05289 12.4216 1.9998 11.9999 2.00005ZM12.9999 19.9381C14.738 19.7186 16.3561 18.9349 17.6059 17.7073C18.8558 16.4797 19.6683 14.8759 19.9189 13.1421C19.9566 12.8795 19.8884 12.6127 19.7294 12.4004C19.5704 12.1881 19.3335 12.0477 19.0709 12.0101C18.8084 11.9724 18.5416 12.0406 18.3293 12.1996C18.117 12.3586 17.9766 12.5955 17.9389 12.8581C17.7306 14.2845 17.0159 15.5883 15.9254 16.5311C14.8349 17.4739 13.4415 17.9927 11.9999 17.9927C10.5584 17.9927 9.16499 17.4739 8.07449 16.5311C6.984 15.5883 6.26925 14.2845 6.06094 12.8581C6.02328 12.5955 5.88285 12.3586 5.67056 12.1996C5.45827 12.0406 5.1915 11.9724 4.92894 12.0101C4.66637 12.0477 4.42952 12.1881 4.27049 12.4004C4.11146 12.6127 4.04328 12.8795 4.08094 13.1421C4.33154 14.8759 5.14409 16.4797 6.39392 17.7073C7.64376 18.9349 9.26184 19.7186 10.9999 19.9381V21.0001C10.9999 21.2653 11.1053 21.5196 11.2928 21.7072C11.4804 21.8947 11.7347 22.0001 11.9999 22.0001C12.2652 22.0001 12.5195 21.8947 12.707 21.7072C12.8946 21.5196 12.9999 21.2653 12.9999 21.0001V19.9381Z\" />",
    "filled": true
  },
  "RecordTape": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M17.5 16C18.4283 16 19.3185 15.6313 19.9749 14.9749C20.6313 14.3185 21 13.4283 21 12.5C21 11.5717 20.6313 10.6815 19.9749 10.0251C19.3185 9.36875 18.4283 9 17.5 9C16.5717 9 15.6815 9.36875 15.0251 10.0251C14.3687 10.6815 14 11.5717 14 12.5C14 13.4283 14.3687 14.3185 15.0251 14.9749C15.6815 15.6313 16.5717 16 17.5 16ZM17.5 16H6.5M6.5 16C6.95963 16 7.41475 15.9095 7.83939 15.7336C8.26403 15.5577 8.64987 15.2999 8.97487 14.9749C9.29988 14.6499 9.55769 14.264 9.73358 13.8394C9.90947 13.4148 10 12.9596 10 12.5C10 11.5717 9.63125 10.6815 8.97487 10.0251C8.3185 9.36875 7.42826 9 6.5 9C5.57174 9 4.6815 9.36875 4.02513 10.0251C3.36875 10.6815 3 11.5717 3 12.5C3 12.9596 3.09053 13.4148 3.26642 13.8394C3.44231 14.264 3.70012 14.6499 4.02513 14.9749C4.35013 15.2999 4.73597 15.5577 5.16061 15.7336C5.58525 15.9095 6.04037 16 6.5 16Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />",
    "filled": false
  },
  "Record": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M12 18C13.5913 18 15.1174 17.3679 16.2426 16.2426C17.3679 15.1174 18 13.5913 18 12C18 10.4087 17.3679 8.88258 16.2426 7.75736C15.1174 6.63214 13.5913 6 12 6C10.4087 6 8.88258 6.63214 7.75736 7.75736C6.63214 8.88258 6 10.4087 6 12C6 13.5913 6.63214 15.1174 7.75736 16.2426C8.88258 17.3679 10.4087 18 12 18ZM12 2C6.477 2 2 6.477 2 12C2 17.523 6.477 22 12 22C17.523 22 22 17.523 22 12C22 6.477 17.523 2 12 2ZM3.5 12C3.5 9.74566 4.39553 7.58365 5.98959 5.98959C7.58365 4.39553 9.74566 3.5 12 3.5C14.2543 3.5 16.4163 4.39553 18.0104 5.98959C19.6045 7.58365 20.5 9.74566 20.5 12C20.5 14.2543 19.6045 16.4163 18.0104 18.0104C16.4163 19.6045 14.2543 20.5 12 20.5C9.74566 20.5 7.58365 19.6045 5.98959 18.0104C4.39553 16.4163 3.5 14.2543 3.5 12Z\" />",
    "filled": true
  },
  "Play": {
    "viewBox": "0 0 24 24",
    "body": "<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M5.66901 4.75976C5.69602 4.5327 5.77562 4.31507 5.90149 4.12418C6.02736 3.93328 6.19604 3.77438 6.39409 3.66011C6.59215 3.54584 6.81414 3.47934 7.0424 3.46592C7.27067 3.45249 7.49892 3.4925 7.70901 3.58276C8.77101 4.03676 11.151 5.11576 14.171 6.85876C17.192 8.60276 19.317 10.1258 20.24 10.8168C21.028 11.4078 21.03 12.5798 20.241 13.1728C19.327 13.8598 17.228 15.3628 14.171 17.1288C11.111 18.8948 8.75901 19.9608 7.70701 20.4088C6.80101 20.7958 5.78701 20.2088 5.66901 19.2318C5.53101 18.0898 5.27301 15.4968 5.27301 11.9948C5.27301 8.49476 5.53001 5.90276 5.66901 4.75976Z\" />",
    "filled": true
  },
  "Stop": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M19.75 6.75V17.25C19.7474 17.9122 19.4831 18.5466 19.0149 19.0149C18.5466 19.4831 17.9122 19.7474 17.25 19.75H6.75C6.08777 19.7474 5.45341 19.4831 4.98514 19.0149C4.51687 18.5466 4.25263 17.9122 4.25 17.25V6.75C4.25 6.08696 4.51339 5.45107 4.98223 4.98223C5.45107 4.51339 6.08696 4.25 6.75 4.25H17.25C17.913 4.25 18.5489 4.51339 19.0178 4.98223C19.4866 5.45107 19.75 6.08696 19.75 6.75Z\" />",
    "filled": true
  },
  "Pause": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M6 18.4V5.6C6 5.44087 6.06321 5.28826 6.17574 5.17574C6.28826 5.06321 6.44087 5 6.6 5H9.4C9.55913 5 9.71174 5.06321 9.82426 5.17574C9.93679 5.28826 10 5.44087 10 5.6V18.4C10 18.5591 9.93679 18.7117 9.82426 18.8243C9.71174 18.9368 9.55913 19 9.4 19H6.6C6.44087 19 6.28826 18.9368 6.17574 18.8243C6.06321 18.7117 6 18.5591 6 18.4ZM14 18.4V5.6C14 5.44087 14.0632 5.28826 14.1757 5.17574C14.2883 5.06321 14.4409 5 14.6 5H17.4C17.5591 5 17.7117 5.06321 17.8243 5.17574C17.9368 5.28826 18 5.44087 18 5.6V18.4C18 18.5591 17.9368 18.7117 17.8243 18.8243C17.7117 18.9368 17.5591 19 17.4 19H14.6C14.4409 19 14.2883 18.9368 14.1757 18.8243C14.0632 18.7117 14 18.5591 14 18.4Z\" stroke-width=\"1.5\" />",
    "filled": false
  },
  "Footprint": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M6.5 1C7.91667 1 9.021 1.62933 9.813 2.888C10.605 4.14667 11.0007 5.51733 11 7C11 7.68333 10.929 8.33333 10.787 8.95C10.645 9.56667 10.4827 10.1167 10.3 10.6L3.175 12.025C2.925 11.5417 2.66667 10.871 2.4 10.013C2.13333 9.155 2 8.15067 2 7C2 5.28333 2.425 3.854 3.275 2.712C4.125 1.57 5.2 0.999334 6.5 1ZM7.875 18C6.69167 18 5.771 17.5877 5.113 16.763C4.455 15.9383 4.084 14.984 4 13.9L10.45 12.6C10.5833 12.8833 10.7083 13.2043 10.825 13.563C10.9417 13.9217 11 14.2923 11 14.675C11 15.625 10.704 16.4167 10.112 17.05C9.52 17.6833 8.77367 18 7.875 18ZM17.5 6C18.8 6 19.875 6.571 20.725 7.713C21.575 8.855 22 10.284 22 12C22 13.15 21.8667 14.1543 21.6 15.013C21.3333 15.8717 21.075 16.5423 20.825 17.025L13.7 15.6C13.5167 15.1167 13.3543 14.5667 13.213 13.95C13.0717 13.3333 13.0007 12.6833 13 12C13 10.5167 13.396 9.146 14.188 7.888C14.98 6.63 16.084 6.00067 17.5 6ZM16.125 23C15.225 23 14.479 22.6833 13.887 22.05C13.295 21.4167 12.9993 20.625 13 19.675C13 19.2917 13.0583 18.921 13.175 18.563C13.2917 18.205 13.4167 17.884 13.55 17.6L19.975 18.9C19.8917 19.9833 19.525 20.9377 18.875 21.763C18.225 22.5883 17.3083 23.0007 16.125 23Z\" />",
    "filled": true
  },
  "MedicalCard": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M12 11.5H5V10.5H12V11.5ZM5 9.5H12V8.5H5V9.5ZM12 13.5H5V12.5H12V13.5ZM5 15.5H12V14.5H5V15.5ZM14 13.72C13.9999 13.572 14.0327 13.4259 14.096 13.2921C14.1592 13.1583 14.2514 13.0403 14.3658 12.9464C14.4802 12.8526 14.614 12.7853 14.7576 12.7494C14.9012 12.7136 15.0509 12.71 15.196 12.739L16.304 12.961C16.4334 12.9869 16.5666 12.9869 16.696 12.961L17.804 12.739C17.9491 12.71 18.0988 12.7136 18.2424 12.7494C18.386 12.7853 18.5198 12.8526 18.6342 12.9464C18.7486 13.0403 18.8408 13.1583 18.904 13.2921C18.9673 13.4259 19.0001 13.572 19 13.72V16H14V13.72ZM16.5 12C17.0304 12 17.5391 11.7893 17.9142 11.4142C18.2893 11.0391 18.5 10.5304 18.5 10C18.5 9.46957 18.2893 8.96086 17.9142 8.58579C17.5391 8.21071 17.0304 8 16.5 8C15.9696 8 15.4609 8.21071 15.0858 8.58579C14.7107 8.96086 14.5 9.46957 14.5 10C14.5 10.5304 14.7107 11.0391 15.0858 11.4142C15.4609 11.7893 15.9696 12 16.5 12Z\" /><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M3.5 5C3.10218 5 2.72064 5.15804 2.43934 5.43934C2.15804 5.72064 2 6.10218 2 6.5V17.5C2 17.8978 2.15804 18.2794 2.43934 18.5607C2.72064 18.842 3.10218 19 3.5 19H20.5C20.8978 19 21.2794 18.842 21.5607 18.5607C21.842 18.2794 22 17.8978 22 17.5V6.5C22 6.10218 21.842 5.72064 21.5607 5.43934C21.2794 5.15804 20.8978 5 20.5 5H3.5ZM20.5 6H3.5C3.36739 6 3.24021 6.05268 3.14645 6.14645C3.05268 6.24021 3 6.36739 3 6.5V17.5C3 17.6326 3.05268 17.7598 3.14645 17.8536C3.24021 17.9473 3.36739 18 3.5 18H20.5C20.6326 18 20.7598 17.9473 20.8536 17.8536C20.9473 17.7598 21 17.6326 21 17.5V6.5C21 6.36739 20.9473 6.24021 20.8536 6.14645C20.7598 6.05268 20.6326 6 20.5 6Z\" />",
    "filled": true
  },
  "Pdf": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M7.503 13.002C7.37039 13.002 7.24321 13.0547 7.14945 13.1484C7.05568 13.2422 7.003 13.3694 7.003 13.502V16.502C7.003 16.6346 7.05568 16.7618 7.14945 16.8556C7.24321 16.9493 7.37039 17.002 7.503 17.002C7.63561 17.002 7.76279 16.9493 7.85655 16.8556C7.95032 16.7618 8.003 16.6346 8.003 16.502V16.002H8.5C8.89782 16.002 9.27936 15.844 9.56066 15.5627C9.84196 15.2814 10 14.8998 10 14.502C10 14.1042 9.84196 13.7226 9.56066 13.4413C9.27936 13.16 8.89782 13.002 8.5 13.002H7.503ZM8.5 15.002H8.003V14.002H8.5C8.63261 14.002 8.75979 14.0547 8.85355 14.1484C8.94732 14.2422 9 14.3694 9 14.502C9 14.6346 8.94732 14.7618 8.85355 14.8556C8.75979 14.9493 8.63261 15.002 8.5 15.002ZM14.998 13.502C14.998 13.3694 15.0507 13.2422 15.1444 13.1484C15.2382 13.0547 15.3654 13.002 15.498 13.002H17.003C17.1356 13.002 17.2628 13.0547 17.3566 13.1484C17.4503 13.2422 17.503 13.3694 17.503 13.502C17.503 13.6346 17.4503 13.7618 17.3566 13.8556C17.2628 13.9493 17.1356 14.002 17.003 14.002H15.997L15.996 15.004H17.003C17.1356 15.004 17.2628 15.0567 17.3566 15.1504C17.4503 15.2442 17.503 15.3714 17.503 15.504C17.503 15.6366 17.4503 15.7638 17.3566 15.8576C17.2628 15.9513 17.1356 16.004 17.003 16.004H15.996L15.998 16.501C15.9981 16.5667 15.9853 16.6317 15.9603 16.6924C15.9353 16.7531 15.8986 16.8083 15.8523 16.8548C15.7587 16.9488 15.6316 17.0017 15.499 17.002C15.3664 17.0023 15.2391 16.9498 15.1452 16.8563C15.0512 16.7627 14.9983 16.6356 14.998 16.503L14.995 15.505V15.503L14.998 13.502ZM11.5 13.002H11.998C12.5284 13.002 13.0371 13.2127 13.4122 13.5878C13.7873 13.9629 13.998 14.4716 13.998 15.002C13.998 15.5324 13.7873 16.0411 13.4122 16.4162C13.0371 16.7913 12.5284 17.002 11.998 17.002H11.5C11.3674 17.002 11.2402 16.9493 11.1464 16.8556C11.0527 16.7618 11 16.6346 11 16.502V13.502C11 13.3694 11.0527 13.2422 11.1464 13.1484C11.2402 13.0547 11.3674 13.002 11.5 13.002ZM12 16.002C12.2652 16.002 12.5196 15.8966 12.7071 15.7091C12.8946 15.5216 13 15.2672 13 15.002C13 14.7368 12.8946 14.4824 12.7071 14.2949C12.5196 14.1074 12.2652 14.002 12 14.002V16.002ZM12 8V2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V10.668C3.409 10.949 3 11.552 3 12.25V17.75C3 18.448 3.409 19.05 4 19.332V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V19.332C20.591 19.051 21 18.448 21 17.75V12.25C21 11.552 20.591 10.95 20 10.668V10H14C13.4696 10 12.9609 9.78929 12.5858 9.41421C12.2107 9.03914 12 8.53043 12 8ZM4.75 12H19.25C19.3163 12 19.3799 12.0263 19.4268 12.0732C19.4737 12.1201 19.5 12.1837 19.5 12.25V17.75C19.5 17.8163 19.4737 17.8799 19.4268 17.9268C19.3799 17.9737 19.3163 18 19.25 18H4.75C4.6837 18 4.62011 17.9737 4.57322 17.9268C4.52634 17.8799 4.5 17.8163 4.5 17.75V12.25C4.5 12.1837 4.52634 12.1201 4.57322 12.0732C4.62011 12.0263 4.6837 12 4.75 12ZM13.5 8V2.5L19.5 8.5H14C13.8674 8.5 13.7402 8.44732 13.6464 8.35355C13.5527 8.25979 13.5 8.13261 13.5 8Z\" />",
    "filled": true
  },
  "TemporaryChat": {
    "viewBox": "0 0 24 24",
    "body": "<path d=\"M11.612 20.338a8.609 8.609 0 006.644-3.09c2.613-3.099 2.695-7.749.186-10.931a8.628 8.628 0 00-12.91-.78C2.89 8.187 2.32 12.111 3.8 15.321c.123.309.6 1.155.92 1.713a.933.933 0 01-.046 1.005c-.211.298-.478.679-.686.992a.839.839 0 00.693 1.307h.52c2.28 0 5.617-.002 6.411 0z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"4 4\" />",
    "filled": false
  }
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "assets/kaizen-icons.js", error: String((e && e.message) || e) }); }

// components/actions/LabelButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * LabelButton — a step/segment label chip used in multi-step flows (maps to LabelButton).
 * Steps: active (violet), done (aquamarine tick tone), or idle (muted).
 */
function LabelButton({
  label,
  step,
  state = "idle",
  onClick,
  style,
  ...rest
}) {
  const styles = {
    active: {
      background: "var(--color-primary)",
      color: "var(--color-on-primary)"
    },
    done: {
      background: "var(--light-lilac)",
      color: "var(--light-plum)"
    },
    idle: {
      background: "var(--color-surface-variant)",
      color: "var(--color-text-muted)"
    }
  }[state];
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    onClick: onClick,
    className: "kz-label-md",
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      height: 34,
      padding: "0 14px",
      borderRadius: "var(--radius-pill)",
      border: "none",
      cursor: onClick ? "pointer" : "default",
      ...styles,
      ...style
    }
  }, rest), step != null && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 20,
      height: 20,
      borderRadius: "var(--radius-pill)",
      display: "grid",
      placeItems: "center",
      background: "rgba(255,255,255,.25)",
      fontSize: 11,
      fontWeight: 700
    }
  }, step), label);
}
Object.assign(__ds_scope, { LabelButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/LabelButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Icon — renders a glyph from the Kaizen Health icon registry.
 * The full set (window.KaizenIcons) is extracted verbatim from the product's
 * src/assets/icons/svgs.js. Stroke icons inherit `color`; filled icons inherit it too.
 */
function Icon({
  name,
  size = 24,
  color = "currentColor",
  strokeWidth,
  style,
  className,
  ...rest
}) {
  const set = typeof window !== "undefined" ? window.KaizenIcons : null;
  const def = set && set[name];
  if (!def) {
    // Unknown glyph — render nothing (mirrors BaseIcon behaviour) but keep layout box.
    return /*#__PURE__*/React.createElement("span", {
      style: {
        display: "inline-block",
        width: size,
        height: size,
        ...style
      }
    });
  }
  const stroke = def.filled ? "none" : color;
  const fill = def.filled ? color : "none";
  let body = def.body;
  if (strokeWidth != null && !def.filled) {
    body = body.replace(/stroke-width="[^"]*"/g, `stroke-width="${strokeWidth}"`);
  }
  return /*#__PURE__*/React.createElement("svg", _extends({
    viewBox: def.viewBox,
    width: size,
    height: size,
    fill: fill,
    stroke: stroke,
    className: className,
    style: {
      display: "block",
      flexShrink: 0,
      ...style
    },
    dangerouslySetInnerHTML: {
      __html: body
    }
  }, rest));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/actions/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Button — the primary Kaizen action control (maps to the app's BaseButton).
 * Contained = violet fill with aquamarine label; Outlined = hairline; Ghost = quiet text.
 */
function Button({
  mode = "contained",
  size = "lg",
  leftIcon,
  rightIcon,
  disabled = false,
  loading = false,
  fullWidth = false,
  children,
  style,
  ...rest
}) {
  const height = size === "sm" ? 42 : size === "md" ? 48 : 58;
  const base = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    minWidth: 100,
    height,
    padding: "0 22px",
    borderRadius: "var(--radius-lg)",
    fontFamily: "var(--font-sans)",
    fontWeight: 700,
    fontSize: 16,
    letterSpacing: ".2px",
    lineHeight: "20px",
    border: "1.5px solid transparent",
    cursor: disabled ? "not-allowed" : "pointer",
    width: fullWidth ? "100%" : undefined,
    transition: "background var(--dur-fast) var(--ease-standard),transform var(--dur-fast) var(--ease-standard),box-shadow var(--dur-fast) var(--ease-standard)",
    WebkitTapHighlightColor: "transparent"
  };
  const modes = {
    contained: {
      background: "var(--color-primary)",
      color: "var(--color-on-primary)",
      boxShadow: "0 12px 28px rgba(110,64,243,.22)"
    },
    outlined: {
      background: "transparent",
      color: "var(--color-on-background)",
      borderColor: "var(--color-on-background)"
    },
    ghost: {
      background: "transparent",
      color: "var(--color-text-muted)"
    }
  };
  const disabledStyle = disabled ? {
    background: "var(--color-surface-disabled)",
    color: "var(--color-on-surface-disabled)",
    borderColor: "transparent",
    boxShadow: "none",
    opacity: .8
  } : null;
  const iconColor = mode === "contained" ? "var(--color-on-primary)" : "currentColor";
  const iconSize = size === "sm" ? 16 : 18;
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    disabled: disabled,
    style: {
      ...base,
      ...modes[mode],
      ...disabledStyle,
      ...style
    },
    onMouseEnter: e => {
      if (!disabled && mode === "contained") e.currentTarget.style.background = "var(--violet-hover)";
    },
    onMouseLeave: e => {
      if (!disabled && mode === "contained") e.currentTarget.style.background = "var(--color-primary)";
    },
    onMouseDown: e => {
      if (!disabled) e.currentTarget.style.transform = "scale(.97)";
    },
    onMouseUp: e => {
      e.currentTarget.style.transform = "none";
    }
  }, rest), loading && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "Refresh",
    size: iconSize,
    color: iconColor,
    style: {
      animation: "kz-spin 1s linear infinite"
    }
  }), !loading && leftIcon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: leftIcon,
    size: iconSize,
    color: iconColor
  }), children, !loading && rightIcon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: rightIcon,
    size: iconSize,
    color: iconColor
  }), /*#__PURE__*/React.createElement("style", null, "@keyframes kz-spin{to{transform:rotate(360deg)}}"));
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/Button.jsx", error: String((e && e.message) || e) }); }

// components/actions/FavoriteButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** FavoriteButton — heart toggle (maps to favoriteButton). Filled violet-pink when active. */
function FavoriteButton({
  active = false,
  onToggle,
  size = 40,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    onClick: onToggle,
    "aria-pressed": active,
    style: {
      width: size,
      height: size,
      borderRadius: "var(--radius-pill)",
      border: "none",
      cursor: "pointer",
      background: active ? "var(--candy-pink-100)" : "var(--color-surface-variant)",
      display: "grid",
      placeItems: "center",
      transition: "background var(--dur-fast) var(--ease-standard)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "Heart",
    size: size * 0.5,
    color: active ? "var(--candy-pink-300)" : "var(--color-text-muted)"
  }));
}
Object.assign(__ds_scope, { FavoriteButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/FavoriteButton.jsx", error: String((e && e.message) || e) }); }

// components/actions/FileActionButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** FileActionButton — square icon action tile for file rows (maps to fileActionButton). */
const PURPOSE = {
  download: {
    icon: "FileDownload",
    tone: "var(--sea-green)",
    bg: "var(--light-sea-green)"
  },
  share: {
    icon: "ShareBox",
    tone: "var(--color-primary)",
    bg: "var(--light-lilac)"
  },
  delete: {
    icon: "Trash",
    tone: "var(--error)",
    bg: "var(--red-100)"
  },
  ai: {
    icon: "AiSparkleRounded",
    tone: "var(--violet)",
    bg: "var(--light-lilac)"
  },
  edit: {
    icon: "Edit",
    tone: "var(--color-on-surface)",
    bg: "var(--color-surface-variant)"
  },
  tag: {
    icon: "Bookmark",
    tone: "var(--yellow-400)",
    bg: "var(--yellow-100)"
  }
};
function FileActionButton({
  purpose = "share",
  label,
  onClick,
  style,
  ...rest
}) {
  const p = PURPOSE[purpose] || PURPOSE.share;
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    onClick: onClick,
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 6,
      border: "none",
      background: "transparent",
      cursor: "pointer",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 48,
      height: 48,
      borderRadius: "var(--radius-md)",
      background: p.bg,
      display: "grid",
      placeItems: "center"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: p.icon,
    size: 22,
    color: p.tone
  })), label && /*#__PURE__*/React.createElement("span", {
    className: "kz-label-sm",
    style: {
      color: "var(--color-text-muted)",
      letterSpacing: 0
    }
  }, label));
}
Object.assign(__ds_scope, { FileActionButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/FileActionButton.jsx", error: String((e && e.message) || e) }); }

// components/actions/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * IconButton — a tappable icon with a comfortable hit area (maps to baseIconButton).
 */
function IconButton({
  name,
  size = 24,
  color = "var(--color-on-surface)",
  variant = "plain",
  disabled = false,
  style,
  ...rest
}) {
  const wrap = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: 40,
    height: 40,
    borderRadius: "var(--radius-md)",
    border: "none",
    background: variant === "tonal" ? "var(--color-surface-variant)" : "transparent",
    color,
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.4 : 1,
    transition: "background var(--dur-fast) var(--ease-standard)",
    WebkitTapHighlightColor: "transparent"
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    disabled: disabled,
    style: {
      ...wrap,
      ...style
    },
    onMouseEnter: e => {
      if (!disabled && variant === "plain") e.currentTarget.style.background = "var(--color-surface-variant)";
    },
    onMouseLeave: e => {
      if (!disabled && variant === "plain") e.currentTarget.style.background = "transparent";
    }
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: name,
    size: size,
    color: "currentColor"
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/ai/ChatBubble.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * ChatBubble — a message in the Kai conversation (maps to the bubble family).
 * role "user" = violet fill, right-aligned; role "assistant" = soft surface with a Kai avatar.
 */
function ChatBubble({
  role = "assistant",
  children,
  style,
  ...rest
}) {
  const isUser = role === "user";
  const bubble = {
    maxWidth: "78%",
    padding: "12px 16px",
    fontSize: 16,
    lineHeight: 1.45,
    borderRadius: 20,
    ...(isUser ? {
      background: "var(--color-primary)",
      color: "var(--color-on-primary)",
      borderBottomRightRadius: 6
    } : {
      background: "var(--color-surface-variant)",
      color: "var(--color-on-surface)",
      borderBottomLeftRadius: 6
    })
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      alignItems: "flex-end",
      gap: 8,
      justifyContent: isUser ? "flex-end" : "flex-start",
      ...style
    }
  }, rest), !isUser && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 32,
      height: 32,
      flexShrink: 0,
      borderRadius: "var(--radius-pill)",
      background: "var(--light-lilac)",
      display: "grid",
      placeItems: "center"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "Kai",
    size: 20,
    color: "var(--color-primary)"
  })), /*#__PURE__*/React.createElement("div", {
    style: bubble
  }, children));
}
Object.assign(__ds_scope, { ChatBubble });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/ai/ChatBubble.jsx", error: String((e && e.message) || e) }); }

// components/ai/ChatInput.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/**
 * ChatInput — the Kai compose bar (maps to ChatInput). Attachment + text field + send;
 * send turns violet once there's text.
 */
function ChatInput({
  value,
  placeholder = "Ask Kai…",
  onChange,
  onSend,
  onAttach,
  style,
  ...rest
}) {
  const [internal, setInternal] = useState(value ?? "");
  const v = value ?? internal;
  const set = t => {
    setInternal(t);
    onChange && onChange(t);
  };
  const send = () => {
    if ((v || "").trim()) {
      onSend && onSend(v);
      setInternal("");
    }
  };
  const has = (v || "").trim().length > 0;
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      padding: "10px 12px",
      background: "var(--color-surface)",
      borderTop: "1px solid var(--color-border)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onAttach,
    style: {
      width: 40,
      height: 40,
      borderRadius: "var(--radius-md)",
      border: "none",
      background: "transparent",
      display: "grid",
      placeItems: "center",
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "AiAttachment",
    size: 22,
    color: "var(--color-text-muted)"
  })), /*#__PURE__*/React.createElement("input", {
    value: v,
    placeholder: placeholder,
    onChange: e => set(e.target.value),
    onKeyDown: e => e.key === "Enter" && send(),
    style: {
      flex: 1,
      minWidth: 0,
      border: "none",
      outline: "none",
      background: "var(--color-surface-input)",
      borderRadius: "var(--radius-pill)",
      padding: "11px 16px",
      font: "inherit",
      fontSize: 15,
      color: "var(--color-on-surface)"
    }
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: send,
    style: {
      width: 42,
      height: 42,
      flexShrink: 0,
      borderRadius: "var(--radius-pill)",
      border: "none",
      cursor: "pointer",
      display: "grid",
      placeItems: "center",
      background: has ? "var(--color-primary)" : "var(--color-surface-variant)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "Publish",
    size: 20,
    color: has ? "var(--color-on-primary)" : "var(--color-text-muted)"
  })));
}
Object.assign(__ds_scope, { ChatInput });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/ai/ChatInput.jsx", error: String((e && e.message) || e) }); }

// components/ai/MemoryChip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * MemoryChip — a fact Kai remembers about a family member (maps to MemoryChip).
 * Lilac pill with a brain glyph; `state="added"` fills violet to confirm.
 */
function MemoryChip({
  label,
  state = "default",
  onToggle,
  style,
  ...rest
}) {
  const added = state === "added";
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    onClick: onToggle,
    className: "kz-label-md",
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      height: 32,
      padding: "0 12px",
      borderRadius: "var(--radius-pill)",
      cursor: onToggle ? "pointer" : "default",
      background: added ? "var(--color-primary)" : "var(--light-lilac)",
      color: added ? "var(--color-on-primary)" : "var(--light-plum)",
      border: "none",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: added ? "Check" : "Brain",
    size: 16,
    color: "currentColor",
    strokeWidth: added ? 3 : undefined
  }), label);
}
Object.assign(__ds_scope, { MemoryChip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/ai/MemoryChip.jsx", error: String((e && e.message) || e) }); }

// components/data/Accordion.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/**
 * Accordion — expandable section with a title row and chevron (maps to BaseAccordion).
 * Bottom hairline; chevron flips up/down.
 */
function Accordion({
  title,
  defaultOpen = true,
  children,
  style,
  ...rest
}) {
  const [open, setOpen] = useState(defaultOpen);
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      borderBottom: "1px solid var(--color-outline-subtle)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setOpen(!open),
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      width: "100%",
      padding: "12px 0",
      border: "none",
      background: "transparent",
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "kz-title-lg",
    style: {
      color: "var(--color-on-surface)"
    }
  }, title), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: open ? "ChevronUp" : "ChevronDown",
    size: 24,
    color: "var(--color-text-muted)"
  })), open && /*#__PURE__*/React.createElement("div", {
    style: {
      paddingBottom: 12
    }
  }, children));
}
Object.assign(__ds_scope, { Accordion });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Accordion.jsx", error: String((e && e.message) || e) }); }

// components/data/Avatar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Avatar — circular person/entity image or initials (maps to the Avatar family).
 * Optional violet→aquamarine story ring.
 */
function Avatar({
  src,
  name = "",
  size = 44,
  ring = false,
  style,
  ...rest
}) {
  const initials = name.split(" ").map(w => w[0]).filter(Boolean).slice(0, 2).join("").toUpperCase();
  const inner = size - (ring ? 6 : 0);
  const img = /*#__PURE__*/React.createElement("span", {
    style: {
      width: inner,
      height: inner,
      borderRadius: "var(--radius-pill)",
      overflow: "hidden",
      display: "grid",
      placeItems: "center",
      background: "var(--color-surface-strong)",
      color: "var(--color-primary)",
      fontFamily: "var(--font-sans)",
      fontWeight: 700,
      fontSize: inner * 0.4,
      flexShrink: 0
    }
  }, src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: name,
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover"
    }
  }) : initials);
  if (!ring) return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      ...style
    }
  }, rest), img);
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-grid",
      placeItems: "center",
      width: size,
      height: size,
      borderRadius: "var(--radius-pill)",
      background: "linear-gradient(135deg,var(--violet),var(--aquamarine))",
      padding: 3,
      ...style
    }
  }, rest), img);
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/data/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Badge — small status/count pill (maps to the label family). Tones map to semantic colors. */
const TONES = {
  neutral: {
    bg: "var(--color-surface-variant)",
    fg: "var(--color-text-muted)"
  },
  violet: {
    bg: "var(--light-lilac)",
    fg: "var(--light-plum)"
  },
  success: {
    bg: "var(--grass-100)",
    fg: "var(--grass-300)"
  },
  notice: {
    bg: "var(--orange-100)",
    fg: "var(--orange-300)"
  },
  error: {
    bg: "var(--red-100)",
    fg: "var(--error)"
  },
  info: {
    bg: "var(--light-sea-green)",
    fg: "var(--sea-green)"
  }
};
function Badge({
  children,
  tone = "neutral",
  dot = false,
  style,
  ...rest
}) {
  const t = TONES[tone] || TONES.neutral;
  return /*#__PURE__*/React.createElement("span", _extends({
    className: "kz-label-xxs",
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 5,
      padding: dot ? 0 : "3px 9px",
      minWidth: dot ? 8 : undefined,
      height: dot ? 8 : undefined,
      borderRadius: "var(--radius-pill)",
      background: t.bg,
      color: t.fg,
      textTransform: "uppercase",
      letterSpacing: ".5px",
      ...style
    }
  }, rest), !dot && children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Badge.jsx", error: String((e && e.message) || e) }); }

// components/data/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Card — the standard content surface (maps to BaseBox / BaseSection).
 * White surface, 1px cloud hairline, soft plum-tinted shadow, 20px radius.
 */
function Card({
  padding = 20,
  radius = 20,
  elevated = true,
  children,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      background: "var(--color-surface)",
      border: "1px solid var(--color-border)",
      borderRadius: radius,
      padding,
      boxShadow: elevated ? "var(--shadow-soft)" : "none",
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Card.jsx", error: String((e && e.message) || e) }); }

// components/data/DocumentCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** DocumentCard — a saved document tile (maps to Document card). Type icon, title, meta, category tag. */
const DTONE = {
  file: {
    bg: "var(--candy-pink-100)",
    fg: "var(--candy-pink-500)",
    icon: "FileText"
  },
  medication: {
    bg: "var(--cyan-100)",
    fg: "var(--cyan-500)",
    icon: "Pill"
  },
  note: {
    bg: "var(--yellow-100)",
    fg: "var(--yellow-500)",
    icon: "Bill"
  },
  event: {
    bg: "var(--heather-100)",
    fg: "var(--heather-500)",
    icon: "Calendar"
  }
};
function DocumentCard({
  type = "file",
  title,
  meta,
  tag,
  onClick,
  style,
  ...rest
}) {
  const t = DTONE[type] || DTONE.file;
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    onClick: onClick,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 14,
      width: "100%",
      textAlign: "left",
      padding: 14,
      borderRadius: "var(--radius-lg)",
      background: "var(--color-surface)",
      border: "1px solid var(--color-border)",
      boxShadow: "var(--shadow-soft)",
      cursor: "pointer",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 48,
      height: 48,
      flexShrink: 0,
      borderRadius: "var(--radius-md)",
      background: t.bg,
      display: "grid",
      placeItems: "center"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: t.icon,
    size: 24,
    color: t.fg
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "kz-title-sm",
    style: {
      color: "var(--color-on-surface)",
      display: "block",
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap"
    }
  }, title), meta && /*#__PURE__*/React.createElement("span", {
    className: "kz-body-sm",
    style: {
      color: "var(--color-text-muted)"
    }
  }, meta)), tag && /*#__PURE__*/React.createElement("span", {
    style: {
      minHeight: 24,
      maxWidth: "100%",
      boxSizing: "border-box",
      display: "inline-flex",
      flexShrink: 1,
      alignItems: "center",
      padding: "3px 8px",
      borderRadius: 6,
      background: t.bg,
      color: t.fg,
      fontSize: 12,
      fontWeight: 600,
      letterSpacing: ".2px",
      overflowWrap: "anywhere",
      textAlign: "center",
      whiteSpace: "normal"
    }
  }, tag));
}
Object.assign(__ds_scope, { DocumentCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/DocumentCard.jsx", error: String((e && e.message) || e) }); }

// components/data/GroupCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** GroupCard — a family/care group summary (maps to Group card). Stacked avatars, name, meta. */
function GroupCard({
  name,
  members = [],
  meta,
  onClick,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    onClick: onClick,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      width: "100%",
      textAlign: "left",
      padding: 16,
      borderRadius: "var(--radius-lg)",
      background: "var(--color-surface)",
      border: "1px solid var(--color-border)",
      boxShadow: "var(--shadow-soft)",
      cursor: "pointer",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex"
    }
  }, members.slice(0, 4).map((m, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      marginLeft: i ? -12 : 0,
      borderRadius: "var(--radius-pill)",
      boxShadow: "0 0 0 2px var(--color-surface)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Avatar, {
    name: m,
    size: 40
  })))), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "kz-title-sm",
    style: {
      color: "var(--color-on-surface)",
      display: "block"
    }
  }, name), meta && /*#__PURE__*/React.createElement("span", {
    className: "kz-body-sm",
    style: {
      color: "var(--color-text-muted)"
    }
  }, meta)), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "ChevronRight",
    size: 20,
    color: "var(--color-outline)"
  }));
}
Object.assign(__ds_scope, { GroupCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/GroupCard.jsx", error: String((e && e.message) || e) }); }

// components/data/LineChart.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * LineChart — lightweight trend chart (maps to BaseLineChart). Renders a smooth-ish
 * polyline with an aquamarine area fill; optional last-point marker.
 */
function LineChart({
  data = [],
  width = 320,
  height = 120,
  color = "var(--aquamarine)",
  stroke = "var(--color-primary)",
  marker = true,
  style,
  ...rest
}) {
  const vals = data.length ? data : [3, 5, 4, 6, 5, 7, 8];
  const max = Math.max(...vals),
    min = Math.min(...vals),
    range = max - min || 1;
  const pad = 8;
  const pts = vals.map((v, i) => {
    const x = pad + i * (width - pad * 2) / (vals.length - 1);
    const y = pad + (1 - (v - min) / range) * (height - pad * 2);
    return [x, y];
  });
  const line = pts.map(p => p.join(",")).join(" ");
  const area = `${pad},${height - pad} ${line} ${width - pad},${height - pad}`;
  const last = pts[pts.length - 1];
  const id = "kzlc" + Math.random().toString(36).slice(2, 7);
  return /*#__PURE__*/React.createElement("svg", _extends({
    width: width,
    height: height,
    viewBox: `0 0 ${width} ${height}`,
    style: style
  }, rest), /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
    id: id,
    x1: "0",
    y1: "0",
    x2: "0",
    y2: "1"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0%",
    stopColor: color,
    stopOpacity: "0.35"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "100%",
    stopColor: color,
    stopOpacity: "0"
  }))), /*#__PURE__*/React.createElement("polyline", {
    points: area,
    fill: `url(#${id})`,
    stroke: "none"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: line,
    fill: "none",
    stroke: stroke,
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }), marker && /*#__PURE__*/React.createElement("circle", {
    cx: last[0],
    cy: last[1],
    r: "4.5",
    fill: "var(--color-surface)",
    stroke: stroke,
    strokeWidth: "2.5"
  }));
}
Object.assign(__ds_scope, { LineChart });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/LineChart.jsx", error: String((e && e.message) || e) }); }

// components/data/ListItem.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * ListItem — a row with a leading icon tile, title/subtitle, and trailing content
 * (maps to list/HealthRecord + listItem/Small). Use inside a Card or list.
 */
function ListItem({
  icon,
  iconTone,
  title,
  subtitle,
  trailing,
  onClick,
  style,
  ...rest
}) {
  const tile = iconTone || {
    bg: "var(--light-lilac)",
    fg: "var(--color-primary)"
  };
  const Tag = onClick ? "button" : "div";
  return /*#__PURE__*/React.createElement(Tag, _extends({
    onClick: onClick,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      width: "100%",
      padding: "12px 4px",
      border: "none",
      background: "transparent",
      textAlign: "left",
      cursor: onClick ? "pointer" : "default",
      ...style
    }
  }, rest), icon && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 44,
      height: 44,
      flexShrink: 0,
      borderRadius: "var(--radius-md)",
      background: tile.bg,
      display: "grid",
      placeItems: "center"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 22,
    color: tile.fg
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      minWidth: 0,
      display: "flex",
      flexDirection: "column",
      gap: 2
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "kz-title-sm",
    style: {
      color: "var(--color-on-surface)",
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap"
    }
  }, title), subtitle && /*#__PURE__*/React.createElement("span", {
    className: "kz-body-sm",
    style: {
      color: "var(--color-text-muted)"
    }
  }, subtitle)), trailing != null ? trailing : onClick ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "ChevronRight",
    size: 20,
    color: "var(--color-outline)"
  }) : null);
}
Object.assign(__ds_scope, { ListItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/ListItem.jsx", error: String((e && e.message) || e) }); }

// components/data/NewsCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * NewsCard — health article card (maps to NewsArticleCard / NewsCard).
 * 22px radius, a gradient cover, source row, title/deck, and read-more + save/share actions.
 */
function NewsCard({
  source = "Health News",
  date,
  title,
  deck,
  image,
  cover,
  saved = false,
  onSave,
  onShare,
  onOpen,
  style,
  ...rest
}) {
  const grad = cover || "linear-gradient(135deg,var(--violet),var(--light-plum) 55%,var(--dark-plum))";
  const mono = (source[0] || "H").toUpperCase();
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      padding: 12,
      border: "1px solid var(--color-outline-subtle)",
      borderRadius: 22,
      background: "var(--color-surface)",
      boxShadow: "var(--shadow-soft)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 160,
      borderRadius: 14,
      background: grad,
      position: "relative",
      overflow: "hidden",
      display: "grid",
      placeItems: "center"
    }
  }, image ? /*#__PURE__*/React.createElement("img", {
    src: image,
    alt: "",
    style: {
      position: "absolute",
      inset: 0,
      width: "100%",
      height: "100%",
      objectFit: "cover"
    }
  }) : /*#__PURE__*/React.createElement("div", {
    style: {
      width: 44,
      height: 44,
      borderRadius: 12,
      background: "rgba(255,255,255,.16)",
      border: "1px solid rgba(255,255,255,.3)",
      display: "grid",
      placeItems: "center",
      color: "#fff",
      fontFamily: "var(--font-sans)",
      fontWeight: 700,
      fontSize: 18
    }
  }, mono)), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "16px 8px 0"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 20,
      height: 20,
      borderRadius: 10,
      background: "var(--light-lilac)",
      display: "grid",
      placeItems: "center",
      fontFamily: "var(--font-sans)",
      fontWeight: 700,
      fontSize: 10,
      color: "var(--light-plum)"
    }
  }, mono), /*#__PURE__*/React.createElement("span", {
    className: "kz-label-md",
    style: {
      color: "var(--color-text-muted)"
    }
  }, source), date && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 3,
      height: 3,
      borderRadius: 2,
      background: "var(--color-outline)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "kz-body-sm",
    style: {
      color: "var(--color-on-surface-disabled)"
    }
  }, date))), /*#__PURE__*/React.createElement("div", {
    className: "kz-title-md",
    style: {
      color: "var(--color-on-surface)",
      letterSpacing: "-.18px"
    }
  }, title), deck && /*#__PURE__*/React.createElement("div", {
    className: "kz-body-sm",
    style: {
      color: "var(--color-text-muted)",
      marginTop: 8
    }
  }, deck), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: "var(--color-outline-subtle)",
      margin: "12px 0"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onOpen,
    className: "kz-label-md",
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 7,
      border: "none",
      background: "none",
      color: "var(--color-primary)",
      cursor: "pointer"
    }
  }, "Read more ", /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "Open",
    size: 16,
    color: "var(--color-primary)"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onShare,
    style: {
      width: 34,
      height: 34,
      borderRadius: 17,
      border: "none",
      background: "var(--color-surface-variant)",
      display: "grid",
      placeItems: "center",
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "ShareBox",
    size: 17,
    color: "var(--color-text-muted)"
  })), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onSave,
    style: {
      width: 34,
      height: 34,
      borderRadius: 17,
      border: "none",
      background: "var(--color-surface-variant)",
      display: "grid",
      placeItems: "center",
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "Bookmark",
    size: 17,
    color: saved ? "var(--color-primary)" : "var(--color-text-muted)"
  }))))));
}
Object.assign(__ds_scope, { NewsCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/NewsCard.jsx", error: String((e && e.message) || e) }); }

// components/data/ProgressBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * ProgressBar — 8px track, 50px radius (maps to BaseProgressBar).
 * mode "generic" = teal fill · "brand" = violet · "ai" = pink fill in a gradient frame.
 */
function ProgressBar({
  value = 0,
  mode = "generic",
  style,
  ...rest
}) {
  const pct = Math.max(0, Math.min(100, value));
  const fill = mode === "brand" ? "var(--color-primary)" : mode === "ai" ? "#E876F9" : "#1FA5A3";
  const bar = /*#__PURE__*/React.createElement("div", {
    style: {
      height: 8,
      borderRadius: 50,
      background: mode === "ai" ? "var(--color-surface-light)" : "var(--color-surface-variant)",
      overflow: "hidden",
      width: "100%"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: "100%",
      width: pct + "%",
      borderRadius: 50,
      background: fill,
      transition: "width var(--dur-med) var(--ease-standard)"
    }
  }));
  if (mode !== "ai") return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      width: "100%",
      ...style
    }
  }, rest), bar);
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      padding: 2,
      borderRadius: "var(--radius-lg)",
      background: "linear-gradient(90deg,var(--violet),#E876F9)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      padding: "12px 14px",
      borderRadius: 14,
      background: "var(--color-surface-light)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "AiSparkleRounded",
    size: 20,
    color: "var(--violet)"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, bar)));
}
Object.assign(__ds_scope, { ProgressBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/ProgressBar.jsx", error: String((e && e.message) || e) }); }

// components/data/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Tag — relationship / status label (maps to BaseTag). Contained fills with the
 * heather relationship color; outlined draws a 2px ring.
 */
function Tag({
  label,
  mode = "contained",
  leftIcon,
  rightIcon,
  color,
  style,
  ...rest
}) {
  const accent = color || "var(--heather-300)";
  const filled = mode === "contained";
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 5,
      borderRadius: "var(--radius-sm)",
      padding: "5px 12px",
      background: filled ? accent : "transparent",
      border: filled ? "none" : `2px solid ${accent}`,
      color: filled ? "var(--white)" : accent,
      ...style
    }
  }, rest), leftIcon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: leftIcon,
    size: 18,
    color: "currentColor"
  }), /*#__PURE__*/React.createElement("span", {
    className: "kz-label-lg"
  }, label), rightIcon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: rightIcon,
    size: 18,
    color: "currentColor"
  }));
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Tag.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Alert.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Alert — native-style centered confirm with 1–2 stacked buttons (maps to the Alert family). */
function Alert({
  open = true,
  title,
  message,
  icon,
  confirmLabel = "OK",
  cancelLabel,
  onConfirm,
  onCancel,
  destructive = false,
  style,
  ...rest
}) {
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      inset: 0,
      background: "var(--backdrop)",
      display: "grid",
      placeItems: "center",
      padding: 24,
      zIndex: 1000
    },
    onClick: onCancel
  }, /*#__PURE__*/React.createElement("div", _extends({
    onClick: e => e.stopPropagation(),
    style: {
      width: "min(320px,100%)",
      background: "var(--color-surface)",
      borderRadius: "var(--radius-xl)",
      padding: 24,
      textAlign: "center",
      boxShadow: "var(--shadow-lg)",
      ...style
    }
  }, rest), icon && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 52,
      height: 52,
      margin: "0 auto 14px",
      borderRadius: "var(--radius-lg)",
      background: destructive ? "var(--red-100)" : "var(--light-lilac)",
      display: "grid",
      placeItems: "center"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 26,
    color: destructive ? "var(--error)" : "var(--color-primary)"
  })), title && /*#__PURE__*/React.createElement("div", {
    className: "kz-title-lg",
    style: {
      color: "var(--color-text)"
    }
  }, title), message && /*#__PURE__*/React.createElement("div", {
    className: "kz-body-md",
    style: {
      color: "var(--color-text-body)",
      marginTop: 6
    }
  }, message), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 8,
      marginTop: 20
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onConfirm,
    className: "kz-label-lg",
    style: {
      height: 48,
      borderRadius: "var(--radius-lg)",
      border: "none",
      cursor: "pointer",
      background: destructive ? "var(--error)" : "var(--color-primary)",
      color: destructive ? "var(--white)" : "var(--color-on-primary)"
    }
  }, confirmLabel), cancelLabel && /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onCancel,
    className: "kz-label-lg",
    style: {
      height: 48,
      borderRadius: "var(--radius-lg)",
      border: "none",
      cursor: "pointer",
      background: "transparent",
      color: "var(--color-text-muted)"
    }
  }, cancelLabel))));
}
Object.assign(__ds_scope, { Alert });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Alert.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Banner.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Banner — inline informational strip with an icon, message, and optional action (maps to Banner). */
const BANNER = {
  info: {
    bg: "var(--light-lilac)",
    fg: "var(--light-plum)",
    icon: "AlertCircle"
  },
  success: {
    bg: "var(--grass-100)",
    fg: "var(--grass-300)",
    icon: "CircleCheck"
  },
  notice: {
    bg: "var(--orange-100)",
    fg: "var(--orange-300)",
    icon: "AlertCircle"
  },
  ai: {
    bg: "var(--light-lilac)",
    fg: "var(--violet)",
    icon: "AiSparkleRounded"
  }
};
function Banner({
  title,
  message,
  tone = "info",
  action,
  onAction,
  style,
  ...rest
}) {
  const t = BANNER[tone] || BANNER.info;
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      alignItems: "flex-start",
      gap: 12,
      padding: 16,
      borderRadius: "var(--radius-lg)",
      background: t.bg,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: t.icon,
    size: 22,
    color: t.fg,
    style: {
      marginTop: 1
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, title && /*#__PURE__*/React.createElement("div", {
    className: "kz-title-sm",
    style: {
      color: "var(--color-text)"
    }
  }, title), message && /*#__PURE__*/React.createElement("div", {
    className: "kz-body-md",
    style: {
      color: "var(--color-text-body)",
      marginTop: title ? 2 : 0
    }
  }, message)), action && /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onAction,
    className: "kz-label-md",
    style: {
      border: "none",
      background: "transparent",
      color: t.fg,
      cursor: "pointer",
      whiteSpace: "nowrap",
      padding: "2px 4px"
    }
  }, action));
}
Object.assign(__ds_scope, { Banner });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Banner.jsx", error: String((e && e.message) || e) }); }

// components/feedback/BottomSheet.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * BottomSheet — modal sheet anchored to the bottom (maps to BaseBottomSheet).
 * Grab handle, optional title, rounded top corners. Set `inline` to render in flow (for previews).
 */
function BottomSheet({
  open = true,
  title,
  onClose,
  children,
  inline = false,
  style,
  ...rest
}) {
  if (!open) return null;
  const sheet = /*#__PURE__*/React.createElement("div", _extends({
    style: {
      background: "var(--color-surface)",
      borderTopLeftRadius: "var(--radius-2xl)",
      borderTopRightRadius: "var(--radius-2xl)",
      padding: "12px 20px 24px",
      boxShadow: "0 -12px 40px rgba(40,27,85,.16)",
      ...(inline ? {
        borderRadius: "var(--radius-2xl)"
      } : null),
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 40,
      height: 4,
      borderRadius: 2,
      background: "var(--color-outline-variant)",
      margin: "0 auto 16px"
    }
  }), title && /*#__PURE__*/React.createElement("div", {
    className: "kz-title-lg",
    style: {
      color: "var(--color-on-surface)",
      marginBottom: 12
    }
  }, title), children);
  if (inline) return sheet;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      inset: 0,
      background: "var(--backdrop)",
      display: "flex",
      alignItems: "flex-end",
      zIndex: 1000
    },
    onClick: onClose
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%"
    },
    onClick: e => e.stopPropagation()
  }, sheet));
}
Object.assign(__ds_scope, { BottomSheet });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/BottomSheet.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Dialog.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Dialog — centered modal card with title, body, and stacked/So actions (maps to BaseDialog / Alert). */
function Dialog({
  open = true,
  title,
  children,
  actions,
  onClose,
  icon,
  style,
  ...rest
}) {
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      inset: 0,
      background: "var(--backdrop)",
      display: "grid",
      placeItems: "center",
      padding: 24,
      zIndex: 1000
    },
    onClick: onClose
  }, /*#__PURE__*/React.createElement("div", _extends({
    onClick: e => e.stopPropagation(),
    style: {
      width: "min(420px,100%)",
      background: "var(--color-surface)",
      borderRadius: "var(--radius-xl)",
      padding: 28,
      boxShadow: "var(--shadow-lg)",
      ...style
    }
  }, rest), icon && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 52,
      height: 52,
      borderRadius: "var(--radius-lg)",
      background: "var(--light-lilac)",
      display: "grid",
      placeItems: "center",
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 26,
    color: "var(--color-primary)"
  })), title && /*#__PURE__*/React.createElement("h3", {
    className: "kz-headline-md",
    style: {
      margin: 0,
      color: "var(--color-text)"
    }
  }, title), children && /*#__PURE__*/React.createElement("div", {
    className: "kz-body-lg",
    style: {
      color: "var(--color-text-body)",
      marginTop: 8
    }
  }, children), actions && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      marginTop: 24,
      flexWrap: "wrap"
    }
  }, actions)));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Skeleton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Skeleton — shimmering placeholder (maps to BaseSkeleton). */
function Skeleton({
  width = "100%",
  height = 16,
  radius = 8,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "block",
      width,
      height,
      borderRadius: radius,
      background: "linear-gradient(90deg,var(--color-surface-variant) 25%,color-mix(in srgb,var(--color-surface-variant) 55%,var(--white)) 37%,var(--color-surface-variant) 63%)",
      backgroundSize: "400% 100%",
      animation: "kz-shimmer 1.4s ease infinite",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("style", null, "@keyframes kz-shimmer{0%{background-position:100% 0}100%{background-position:0 0}}"));
}
Object.assign(__ds_scope, { Skeleton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Skeleton.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Spinner.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Spinner — indeterminate circular loader in brand violet. */
function Spinner({
  size = 28,
  color = "var(--color-primary)",
  thickness = 3,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-block",
      width: size,
      height: size,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      width: "100%",
      height: "100%",
      borderRadius: "50%",
      border: `${thickness}px solid color-mix(in srgb, ${color} 22%, transparent)`,
      borderTopColor: color,
      animation: "kz-spin .8s linear infinite"
    }
  }), /*#__PURE__*/React.createElement("style", null, "@keyframes kz-spin{to{transform:rotate(360deg)}}"));
}
Object.assign(__ds_scope, { Spinner });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Spinner.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Toast — transient status message (maps to BaseToast). 70px min height, 16px radius. */
const TOAST = {
  success: {
    bg: "var(--light-sea-green)",
    fg: "var(--sea-green)",
    icon: "CircleCheck"
  },
  warning: {
    bg: "var(--orange-100)",
    fg: "var(--orange-300)",
    icon: "AlertCircle"
  },
  danger: {
    bg: "var(--red-100)",
    fg: "var(--error)",
    icon: "DangerTriangle"
  },
  info: {
    bg: "var(--light-lilac)",
    fg: "var(--light-plum)",
    icon: "Kai"
  }
};
function Toast({
  message,
  type = "success",
  style,
  ...rest
}) {
  const t = TOAST[type] || TOAST.info;
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      minHeight: 70,
      padding: "5px 22px",
      borderRadius: "var(--radius-lg)",
      background: t.bg,
      color: t.fg,
      boxShadow: "var(--shadow-soft)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: t.icon,
    size: 24,
    color: t.fg
  }), /*#__PURE__*/React.createElement("span", {
    className: "kz-body-lg",
    style: {
      color: t.fg,
      marginRight: 22
    }
  }, message));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Checkbox — 24px rounded box. Checked = violet fill, aquamarine tick & border
 * (mirrors BaseCheckbox: fill primary, border/icon tertiary).
 */
function Checkbox({
  checked = false,
  onChange,
  label,
  disabled = false,
  style,
  ...rest
}) {
  const box = {
    width: 24,
    height: 24,
    flexShrink: 0,
    borderRadius: "var(--radius-sm)",
    display: "grid",
    placeItems: "center",
    boxSizing: "border-box",
    border: `2px solid ${checked ? "var(--color-tertiary)" : "var(--color-outline-variant)"}`,
    background: checked ? "var(--color-primary)" : "var(--color-surface-variant)",
    transition: "all var(--dur-fast) var(--ease-standard)"
  };
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 16,
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.5 : 1,
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox",
    checked: checked,
    disabled: disabled,
    onChange: e => onChange && onChange(e.target.checked),
    style: {
      position: "absolute",
      opacity: 0,
      width: 0,
      height: 0
    }
  }, rest)), /*#__PURE__*/React.createElement("span", {
    style: box
  }, checked && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "Check",
    size: 16,
    color: "var(--color-tertiary)",
    strokeWidth: 3
  })), label && /*#__PURE__*/React.createElement("span", {
    className: "kz-label-lg",
    style: {
      color: "var(--color-on-surface)"
    }
  }, label));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Chip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Chip — compact filled token (maps to BaseChip). shape round (25px) or rec (5px);
 * sizes sm/md. Optional leading icon and a close affordance.
 */
function Chip({
  label,
  shape = "round",
  size = "md",
  leftIcon,
  tone,
  onClose,
  onClick,
  style,
  ...rest
}) {
  const height = size === "sm" ? 24 : 30;
  const bg = tone ? tone.bg : "var(--color-surface-strong)";
  const fg = tone ? tone.fg : "var(--color-on-background)";
  const Tag = onClick ? "button" : "span";
  return /*#__PURE__*/React.createElement(Tag, _extends({
    onClick: onClick,
    className: size === "sm" ? "kz-label-sm" : "kz-label-lg",
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 4,
      height,
      padding: shape === "round" ? "0 12px" : "0 8px",
      borderRadius: shape === "round" ? "var(--radius-chip)" : "5px",
      background: bg,
      color: fg,
      border: "none",
      cursor: onClick ? "pointer" : "default",
      whiteSpace: "nowrap",
      ...style
    }
  }, rest), leftIcon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: leftIcon,
    size: size === "sm" ? 14 : 16,
    color: "currentColor"
  }), label, onClose && /*#__PURE__*/React.createElement("span", {
    onClick: e => {
      e.stopPropagation();
      onClose();
    },
    style: {
      display: "inline-flex",
      marginLeft: 2,
      cursor: "pointer",
      opacity: 0.7
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "Close",
    size: size === "sm" ? 14 : 16,
    color: "currentColor"
  })));
}
Object.assign(__ds_scope, { Chip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Chip.jsx", error: String((e && e.message) || e) }); }

// components/forms/DatePicker.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
const DOW = ["S", "M", "T", "W", "T", "F", "S"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/**
 * DatePicker — month calendar grid (maps to baseDatePicker / baseDateCalendar).
 * Selected day is a violet disc; today is ringed.
 */
function DatePicker({
  value,
  onChange,
  month,
  style,
  ...rest
}) {
  const today = new Date();
  const [view, setView] = useState(() => {
    const d = value ? new Date(value) : month ? new Date(month) : today;
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });
  const sel = value ? new Date(value) : null;
  const first = new Date(view.getFullYear(), view.getMonth(), 1).getDay();
  const days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
  const cells = [...Array(first).fill(null), ...Array.from({
    length: days
  }, (_, i) => i + 1)];
  const same = (d, o) => o && d === o.getDate() && view.getMonth() === o.getMonth() && view.getFullYear() === o.getFullYear();
  const shift = n => setView(new Date(view.getFullYear(), view.getMonth() + n, 1));
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      width: 300,
      background: "var(--color-surface)",
      border: "1px solid var(--color-border)",
      borderRadius: "var(--radius-lg)",
      padding: 16,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "kz-title-sm",
    style: {
      color: "var(--color-text)"
    }
  }, MONTHS[view.getMonth()], " ", view.getFullYear()), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => shift(-1),
    style: {
      border: "none",
      background: "none",
      cursor: "pointer",
      display: "grid"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "ChevronLeft",
    size: 20,
    color: "var(--color-text-muted)"
  })), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => shift(1),
    style: {
      border: "none",
      background: "none",
      cursor: "pointer",
      display: "grid"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "ChevronRight",
    size: 20,
    color: "var(--color-text-muted)"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(7,1fr)",
      gap: 2
    }
  }, DOW.map((d, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "kz-label-xxs",
    style: {
      textAlign: "center",
      color: "var(--color-text-muted)",
      padding: "4px 0"
    }
  }, d)), cells.map((d, i) => {
    if (!d) return /*#__PURE__*/React.createElement("div", {
      key: i
    });
    const isSel = same(d, sel),
      isToday = same(d, today);
    return /*#__PURE__*/React.createElement("button", {
      key: i,
      type: "button",
      onClick: () => onChange && onChange(new Date(view.getFullYear(), view.getMonth(), d)),
      className: "kz-body-md",
      style: {
        height: 34,
        borderRadius: "var(--radius-pill)",
        cursor: "pointer",
        border: isToday && !isSel ? "1.5px solid var(--color-primary)" : "none",
        background: isSel ? "var(--color-primary)" : "transparent",
        color: isSel ? "var(--color-on-primary)" : "var(--color-on-surface)"
      }
    }, d);
  })));
}
Object.assign(__ds_scope, { DatePicker });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/DatePicker.jsx", error: String((e && e.message) || e) }); }

// components/forms/DaySelector.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const DOW = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
/** DaySelector — horizontal day chips for schedules (maps to Day / Day Selector). */
function DaySelector({
  days = DOW,
  selected = [],
  onToggle,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      gap: 8,
      ...style
    }
  }, rest), days.map((d, i) => {
    const on = selected.includes(i) || selected.includes(d);
    return /*#__PURE__*/React.createElement("button", {
      key: i,
      type: "button",
      onClick: () => onToggle && onToggle(i),
      className: "kz-label-md",
      style: {
        width: 42,
        height: 42,
        flexShrink: 0,
        borderRadius: "var(--radius-pill)",
        cursor: "pointer",
        border: on ? "none" : "1px solid var(--color-outline-variant)",
        background: on ? "var(--color-primary)" : "transparent",
        color: on ? "var(--color-on-primary)" : "var(--color-text-muted)"
      }
    }, d.slice(0, 1));
  }));
}
Object.assign(__ds_scope, { DaySelector });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/DaySelector.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/**
 * Input — labelled text field with a soft filled box (maps to BaseInput).
 * Fill = surface-input (cloud), 16px radius, violet active outline.
 */
function Input({
  label,
  required = false,
  value,
  placeholder,
  leftIcon,
  rightIcon,
  onRightIconClick,
  prefix,
  errorText,
  disabled = false,
  type = "text",
  style,
  onChange,
  ...rest
}) {
  const [focused, setFocused] = useState(false);
  const box = {
    display: "flex",
    alignItems: "center",
    gap: 8,
    height: 56,
    padding: "0 16px",
    background: "var(--color-surface-input)",
    borderRadius: "var(--radius-lg)",
    border: `1.5px solid ${errorText ? "var(--error)" : focused ? "var(--color-primary)" : "transparent"}`,
    transition: "border-color var(--dur-fast) var(--ease-standard)",
    opacity: disabled ? 0.55 : 1
  };
  const affix = focused ? "var(--color-primary)" : "var(--color-on-surface-disabled)";
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 4,
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    className: "kz-label-md",
    style: {
      color: "var(--color-on-surface)"
    }
  }, label, required && /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--color-primary)"
    }
  }, " *")), /*#__PURE__*/React.createElement("div", {
    style: box
  }, prefix && /*#__PURE__*/React.createElement("span", {
    className: "kz-body-lg",
    style: {
      color: affix
    }
  }, prefix), leftIcon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: leftIcon,
    size: 22,
    color: affix
  }), /*#__PURE__*/React.createElement("input", _extends({
    type: type,
    value: value,
    placeholder: placeholder,
    disabled: disabled,
    onChange: onChange,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    style: {
      flex: 1,
      minWidth: 0,
      border: "none",
      outline: "none",
      background: "transparent",
      font: "inherit",
      fontSize: 16,
      color: "var(--color-on-surface)"
    }
  }, rest)), rightIcon && /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onRightIconClick,
    style: {
      border: "none",
      background: "none",
      padding: 0,
      cursor: "pointer",
      display: "flex"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: rightIcon,
    size: 22,
    color: "var(--color-text-muted)"
  }))), errorText && /*#__PURE__*/React.createElement("span", {
    className: "kz-label-sm",
    style: {
      color: "var(--error)",
      paddingLeft: 4
    }
  }, errorText));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/InputDropdown.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/**
 * InputDropdown — a select-style field that opens a list of options (maps to InputDropdown).
 * Soft cloud fill matching Input; chevron flips when open.
 */
function InputDropdown({
  label,
  value,
  placeholder = "Select",
  options = [],
  onChange,
  style,
  ...rest
}) {
  const [open, setOpen] = useState(false);
  const current = options.find(o => (o.value ?? o) === value);
  const shown = current ? current.label ?? current : null;
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 4,
      position: "relative",
      ...style
    }
  }, rest), label && /*#__PURE__*/React.createElement("span", {
    className: "kz-label-md",
    style: {
      color: "var(--color-on-surface)"
    }
  }, label), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setOpen(!open),
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      height: 56,
      padding: "0 16px",
      background: "var(--color-surface-input)",
      borderRadius: "var(--radius-lg)",
      cursor: "pointer",
      border: `1.5px solid ${open ? "var(--color-primary)" : "transparent"}`
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "kz-body-lg",
    style: {
      color: shown ? "var(--color-on-surface)" : "var(--color-on-surface-disabled)"
    }
  }, shown || placeholder), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: open ? "ChevronUp" : "ChevronDown",
    size: 22,
    color: "var(--color-text-muted)"
  })), open && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: "100%",
      left: 0,
      right: 0,
      marginTop: 6,
      zIndex: 20,
      background: "var(--color-surface)",
      border: "1px solid var(--color-border)",
      borderRadius: "var(--radius-lg)",
      boxShadow: "var(--shadow)",
      overflow: "hidden"
    }
  }, options.map(o => {
    const val = o.value ?? o,
      lbl = o.label ?? o,
      sel = val === value;
    return /*#__PURE__*/React.createElement("button", {
      key: val,
      type: "button",
      onClick: () => {
        onChange && onChange(val);
        setOpen(false);
      },
      className: "kz-body-lg",
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        width: "100%",
        padding: "12px 16px",
        border: "none",
        background: sel ? "var(--color-surface-strong)" : "transparent",
        color: "var(--color-on-surface)",
        cursor: "pointer",
        textAlign: "left"
      }
    }, lbl, sel && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: "Check",
      size: 18,
      color: "var(--color-primary)",
      strokeWidth: 3
    }));
  })));
}
Object.assign(__ds_scope, { InputDropdown });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/InputDropdown.jsx", error: String((e && e.message) || e) }); }

// components/forms/Picker.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Picker — inline wheel-style option list (maps to basePicker). Highlights the centered value. */
function Picker({
  options = [],
  value,
  onChange,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      flexDirection: "column",
      maxHeight: 176,
      overflowY: "auto",
      padding: "4px 0",
      background: "var(--color-surface-input)",
      borderRadius: "var(--radius-lg)",
      ...style
    }
  }, rest), options.map(o => {
    const val = o.value ?? o,
      label = o.label ?? o,
      sel = val === value;
    return /*#__PURE__*/React.createElement("button", {
      key: val,
      type: "button",
      onClick: () => onChange && onChange(val),
      className: sel ? "kz-title-md" : "kz-body-lg",
      style: {
        padding: "10px 16px",
        border: "none",
        background: "transparent",
        cursor: "pointer",
        textAlign: "center",
        color: sel ? "var(--color-primary)" : "var(--color-text-muted)",
        opacity: sel ? 1 : 0.65
      }
    }, label);
  }));
}
Object.assign(__ds_scope, { Picker });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Picker.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Radio — single-choice control. Selected = violet ring + violet dot (maps to BaseRadio). */
function Radio({
  checked = false,
  onChange,
  label,
  disabled = false,
  name,
  value,
  style,
  ...rest
}) {
  const ring = {
    width: 24,
    height: 24,
    flexShrink: 0,
    borderRadius: "var(--radius-pill)",
    display: "grid",
    placeItems: "center",
    boxSizing: "border-box",
    border: `2px solid ${checked ? "var(--color-primary)" : "var(--color-outline-variant)"}`,
    background: "var(--color-surface-variant)",
    transition: "all var(--dur-fast) var(--ease-standard)"
  };
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 16,
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.5 : 1,
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "radio",
    name: name,
    value: value,
    checked: checked,
    disabled: disabled,
    onChange: e => onChange && onChange(e.target.checked),
    style: {
      position: "absolute",
      opacity: 0,
      width: 0,
      height: 0
    }
  }, rest)), /*#__PURE__*/React.createElement("span", {
    style: ring
  }, checked && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 12,
      height: 12,
      borderRadius: "var(--radius-pill)",
      background: "var(--color-primary)"
    }
  })), label && /*#__PURE__*/React.createElement("span", {
    className: "kz-label-lg",
    style: {
      color: "var(--color-on-surface)"
    }
  }, label));
}
Object.assign(__ds_scope, { Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/SearchBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/** SearchBar — Input preset with a Search glyph and a Filter action (maps to BaseSearchBar). */
function SearchBar({
  value,
  onSearch,
  onFilter,
  placeholder = "Search",
  style,
  ...rest
}) {
  const [q, setQ] = useState(value ?? "");
  const active = (q ?? "").length > 0;
  return /*#__PURE__*/React.createElement(__ds_scope.Input, _extends({
    value: q,
    placeholder: placeholder,
    leftIcon: active ? "Close" : "Search",
    rightIcon: "Filter",
    onRightIconClick: onFilter,
    onChange: e => {
      setQ(e.target.value);
      onSearch && onSearch(e.target.value);
    },
    style: style
  }, rest));
}
Object.assign(__ds_scope, { SearchBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/SearchBar.jsx", error: String((e && e.message) || e) }); }

// components/forms/SegmentedControl.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * SegmentedControl — pill container with a sliding violet indicator (maps to BaseSegmentedButtons).
 * Active label uses aquamarine (tertiary); inactive is muted.
 */
function SegmentedControl({
  options = [],
  value,
  onChange,
  style,
  ...rest
}) {
  const idx = Math.max(0, options.findIndex(o => (o.value ?? o) === value));
  const n = options.length || 1;
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: "relative",
      display: "flex",
      width: "100%",
      height: 50,
      border: "1px solid var(--color-outline)",
      borderRadius: "var(--radius-chip)",
      overflow: "hidden",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: "10%",
      height: "80%",
      width: `calc(${100 / n}% - 10px)`,
      left: 5,
      transform: `translateX(calc(${idx} * (100% + 10px)))`,
      background: "var(--color-primary)",
      borderRadius: "var(--radius-chip)",
      transition: "transform var(--dur-med) var(--ease-standard)"
    }
  }), options.map(o => {
    const val = o.value ?? o,
      label = o.label ?? o,
      active = val === value;
    return /*#__PURE__*/React.createElement("button", {
      key: val,
      type: "button",
      onClick: () => onChange && onChange(val),
      className: "kz-label-lg",
      style: {
        position: "relative",
        flex: 1,
        border: "none",
        background: "transparent",
        cursor: "pointer",
        color: active ? "var(--color-tertiary)" : "var(--color-on-surface-disabled)",
        transition: "color var(--dur-med) var(--ease-standard)"
      }
    }, label);
  }));
}
Object.assign(__ds_scope, { SegmentedControl });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/SegmentedControl.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Switch — track fills violet when on, cloud when off; white thumb (maps to BaseSwitch). */
function Switch({
  value = false,
  onChange,
  label,
  disabled = false,
  style,
  ...rest
}) {
  const track = {
    width: 52,
    height: 32,
    flexShrink: 0,
    borderRadius: "var(--radius-pill)",
    padding: 3,
    boxSizing: "border-box",
    background: value ? "var(--color-primary)" : "var(--color-surface-variant)",
    cursor: disabled ? "not-allowed" : "pointer",
    display: "flex",
    alignItems: "center",
    transition: "background var(--dur-fast) var(--ease-standard)",
    border: "none"
  };
  const thumb = {
    width: 26,
    height: 26,
    borderRadius: "var(--radius-pill)",
    background: "var(--white)",
    boxShadow: "0 2px 6px rgba(0,0,0,.2)",
    transform: value ? "translateX(20px)" : "translateX(0)",
    transition: "transform var(--dur-fast) var(--ease-standard)"
  };
  const control = /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    role: "switch",
    "aria-checked": value,
    disabled: disabled,
    onClick: () => onChange && onChange(!value),
    style: {
      ...track,
      opacity: disabled ? 0.5 : 1
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: thumb
  }));
  if (!label) return control;
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 16,
      justifyContent: "space-between",
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "kz-body-lg",
    style: {
      color: "var(--color-on-surface)"
    }
  }, label), control);
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/forms/Textarea.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/** Textarea — multiline field with the same soft fill as Input (maps to baseTextArea). */
function Textarea({
  label,
  value,
  placeholder,
  rows = 4,
  errorText,
  disabled = false,
  style,
  onChange,
  ...rest
}) {
  const [focused, setFocused] = useState(false);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 4,
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    className: "kz-label-md",
    style: {
      color: "var(--color-on-surface)"
    }
  }, label), /*#__PURE__*/React.createElement("textarea", _extends({
    rows: rows,
    value: value,
    placeholder: placeholder,
    disabled: disabled,
    onChange: onChange,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    style: {
      resize: "vertical",
      padding: "14px 16px",
      font: "inherit",
      fontSize: 16,
      color: "var(--color-on-surface)",
      background: "var(--color-surface-input)",
      borderRadius: "var(--radius-lg)",
      outline: "none",
      border: `1.5px solid ${errorText ? "var(--error)" : focused ? "var(--color-primary)" : "transparent"}`,
      opacity: disabled ? 0.55 : 1,
      transition: "border-color var(--dur-fast) var(--ease-standard)"
    }
  }, rest)), errorText && /*#__PURE__*/React.createElement("span", {
    className: "kz-label-sm",
    style: {
      color: "var(--error)",
      paddingLeft: 4
    }
  }, errorText));
}
Object.assign(__ds_scope, { Textarea });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Textarea.jsx", error: String((e && e.message) || e) }); }

// components/navigation/GoBackButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** GoBackButton — circular back control used on media/detail screens (maps to goBackButton). */
function GoBackButton({
  onClick,
  variant = "surface",
  style,
  ...rest
}) {
  const bg = variant === "glass" ? "rgba(23,22,29,.38)" : "var(--color-surface)";
  const fg = variant === "glass" ? "var(--white)" : "var(--color-on-surface)";
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    onClick: onClick,
    "aria-label": "Go back",
    style: {
      width: 40,
      height: 40,
      borderRadius: "var(--radius-pill)",
      border: variant === "glass" ? "none" : "1px solid var(--color-border)",
      background: bg,
      color: fg,
      display: "grid",
      placeItems: "center",
      cursor: "pointer",
      backdropFilter: variant === "glass" ? "blur(10px)" : undefined,
      boxShadow: variant === "surface" ? "var(--shadow-soft)" : "none",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "ArrowNarrowLeft",
    size: 22,
    color: "currentColor"
  }));
}
Object.assign(__ds_scope, { GoBackButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/GoBackButton.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Pagination.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Pagination — carousel position dots (maps to BasePagination). The active dot expands into a violet pill. */
function Pagination({
  count = 3,
  index = 0,
  color = "var(--color-primary)",
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      gap: 8,
      alignItems: "center",
      justifyContent: "center",
      height: 20,
      ...style
    }
  }, rest), Array.from({
    length: count
  }).map((_, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      height: 8,
      width: i === index ? 24 : 8,
      borderRadius: 5,
      background: color,
      opacity: i === index ? 1 : 0.3,
      transition: "all var(--dur-med) var(--ease-standard)"
    }
  })));
}
Object.assign(__ds_scope, { Pagination });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Pagination.jsx", error: String((e && e.message) || e) }); }

// components/navigation/TabBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * TabBar — the app's bottom navigation (maps to the Bottom menu icons family).
 * Four destinations around an elevated violet "+" action. Active tab is violet.
 */
function TabBar({
  items,
  value,
  onChange,
  onAdd,
  style,
  ...rest
}) {
  const tabs = items || [{
    value: "home",
    icon: "HomeIcon",
    label: "Home"
  }, {
    value: "groups",
    icon: "Users",
    label: "Groups"
  }, {
    value: "chat",
    icon: "Kai",
    label: "Kai"
  }, {
    value: "documents",
    icon: "FileText",
    label: "Records"
  }];
  const withCenter = tabs.length >= 4 ? [tabs.slice(0, 2), tabs.slice(2)] : [tabs, []];
  const renderTab = t => {
    const active = t.value === value;
    return /*#__PURE__*/React.createElement("button", {
      key: t.value,
      type: "button",
      onClick: () => onChange && onChange(t.value),
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 3,
        flex: 1,
        border: "none",
        background: "transparent",
        cursor: "pointer",
        padding: "6px 0"
      }
    }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: t.icon === "HomeIcon" ? "GridLayout" : t.icon,
      size: 24,
      color: active ? "var(--color-primary)" : "var(--color-text-muted)"
    }), /*#__PURE__*/React.createElement("span", {
      className: "kz-label-xxs",
      style: {
        color: active ? "var(--color-primary)" : "var(--color-text-muted)",
        letterSpacing: ".2px",
        textTransform: "none"
      }
    }, t.label));
  };
  return /*#__PURE__*/React.createElement("nav", _extends({
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      height: 74,
      padding: "0 18px",
      background: "var(--color-surface)",
      borderTop: "1px solid var(--color-border)",
      ...style
    }
  }, rest), withCenter[0].map(renderTab), onAdd && /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onAdd,
    style: {
      width: 54,
      height: 54,
      borderRadius: "var(--radius-pill)",
      background: "var(--color-primary)",
      border: "none",
      display: "grid",
      placeItems: "center",
      cursor: "pointer",
      boxShadow: "0 10px 22px rgba(110,64,243,.35)",
      marginTop: -18,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "NavPlus",
    size: 22,
    color: "var(--white)"
  })), withCenter[1].map(renderTab));
}
Object.assign(__ds_scope, { TabBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/TabBar.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/**
 * Tabs — scrollable pill tabs (maps to BaseTabs). Selected = tinted violet fill,
 * unselected = white with a hairline. Optional leading icon per tab.
 */
function Tabs({
  items = [],
  value,
  onChange,
  style,
  ...rest
}) {
  const [internal, setInternal] = useState(value ?? (items[0] && (items[0].value ?? items[0])));
  const active = value ?? internal;
  const pick = v => {
    setInternal(v);
    onChange && onChange(v);
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      gap: 8,
      overflowX: "auto",
      ...style
    }
  }, rest), items.map(it => {
    const v = it.value ?? it,
      label = it.label ?? it,
      sel = v === active;
    return /*#__PURE__*/React.createElement("button", {
      key: v,
      type: "button",
      onClick: () => pick(v),
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        height: 38,
        padding: "0 14px",
        flexShrink: 0,
        borderRadius: "var(--radius-sm)",
        cursor: "pointer",
        background: sel ? "color-mix(in srgb, var(--violet) 10%, transparent)" : "var(--color-surface)",
        border: sel ? "none" : "1px solid var(--color-smoke)",
        color: sel ? "var(--color-on-background)" : "var(--color-text-muted)",
        fontFamily: "var(--font-sans)",
        fontWeight: sel ? 700 : 500,
        fontSize: 15
      }
    }, it.icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: it.icon,
      size: 18,
      color: "currentColor"
    }), label);
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// components/navigation/TopBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * TopBar — screen header (maps to Navbar / Header). Optional back button, centered
 * or leading title, and trailing action icons.
 */
function TopBar({
  title,
  onBack,
  actions,
  align = "left",
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("header", _extends({
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      height: 60,
      padding: "0 12px",
      background: "var(--color-background)",
      ...style
    }
  }, rest), onBack && /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onBack,
    style: {
      width: 40,
      height: 40,
      borderRadius: "var(--radius-md)",
      border: "none",
      background: "transparent",
      display: "grid",
      placeItems: "center",
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "ArrowNarrowLeft",
    size: 24,
    color: "var(--color-on-background)"
  })), /*#__PURE__*/React.createElement("span", {
    className: "kz-title-lg",
    style: {
      flex: 1,
      color: "var(--color-on-background)",
      textAlign: align === "center" ? "center" : "left",
      paddingLeft: align === "left" && !onBack ? 4 : 0
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 4
    }
  }, actions));
}
Object.assign(__ds_scope, { TopBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/TopBar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/mobile-app/screens.jsx
try { (() => {
function boot() {
  const {
    Icon,
    Button,
    IconButton,
    Card,
    ListItem,
    Avatar,
    Badge,
    Tag,
    Chip,
    SearchBar,
    Input,
    SegmentedControl,
    ProgressBar,
    Banner,
    Toast,
    TabBar,
    TopBar,
    ChatBubble,
    MemoryChip,
    Switch
  } = window.KaizenHealthDesignSystem_869e5e;
  const FRAME_CSS = `.kzframe .phone{width:390px;background:#000;border-radius:52px;padding:11px;box-shadow:0 40px 90px rgba(0,0,0,.5)}.kzframe .screen{position:relative;width:368px;height:720px;background:var(--color-background);border-radius:42px;overflow:hidden;display:flex;flex-direction:column}.kzframe .statusbar{height:44px;display:flex;align-items:center;justify-content:space-between;padding:0 26px;flex-shrink:0}.kzframe .statusbar .time{font-weight:700;font-size:14px;color:var(--color-on-background)}.kzframe .statusbar .icons{display:flex;gap:6px;align-items:center;color:var(--color-on-background)}.kzframe .body{flex:1;overflow-y:auto;overflow-x:hidden}.kzframe .body::-webkit-scrollbar{display:none}.kzframe .pad{padding:0 20px}.kzframe .stack{display:flex;flex-direction:column}`;
  const StatusBar = () => /*#__PURE__*/React.createElement("div", {
    className: "statusbar"
  }, /*#__PURE__*/React.createElement("span", {
    className: "time"
  }, "9:41"), /*#__PURE__*/React.createElement("span", {
    className: "icons"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "Global",
    size: 15
  }), /*#__PURE__*/React.createElement(Icon, {
    name: "Chart",
    size: 15
  }), /*#__PURE__*/React.createElement(Icon, {
    name: "Fire",
    size: 15
  })));

  /* ---------- Health score ring ---------- */
  function ScoreRing({
    score = 82,
    size = 132,
    stroke = 12
  }) {
    const r = (size - stroke) / 2,
      c = 2 * Math.PI * r,
      off = c * (1 - score / 100);
    return /*#__PURE__*/React.createElement("svg", {
      width: size,
      height: size,
      viewBox: `0 0 ${size} ${size}`
    }, /*#__PURE__*/React.createElement("circle", {
      cx: size / 2,
      cy: size / 2,
      r: r,
      fill: "none",
      stroke: "var(--color-surface-variant)",
      strokeWidth: stroke
    }), /*#__PURE__*/React.createElement("circle", {
      cx: size / 2,
      cy: size / 2,
      r: r,
      fill: "none",
      stroke: "var(--aquamarine)",
      strokeWidth: stroke,
      strokeLinecap: "round",
      strokeDasharray: c,
      strokeDashoffset: off,
      transform: `rotate(-90 ${size / 2} ${size / 2})`
    }), /*#__PURE__*/React.createElement("text", {
      x: "50%",
      y: "47%",
      textAnchor: "middle",
      dominantBaseline: "middle",
      fontFamily: "var(--font-sans)",
      fontWeight: "800",
      fontSize: size * 0.28,
      fill: "var(--color-on-background)"
    }, score), /*#__PURE__*/React.createElement("text", {
      x: "50%",
      y: "66%",
      textAnchor: "middle",
      fontFamily: "var(--font-sans)",
      fontWeight: "600",
      fontSize: "11",
      letterSpacing: "1",
      fill: "var(--color-text-muted)"
    }, "SCORE"));
  }
  const MEMBERS = [{
    name: "Maya Chen",
    score: 82,
    me: true
  }, {
    name: "Dad",
    score: 74
  }, {
    name: "Mom",
    score: 88
  }, {
    name: "Leo",
    score: 91
  }];

  /* ---------- HOME ---------- */
  function Home({
    go
  }) {
    return /*#__PURE__*/React.createElement("div", {
      className: "body"
    }, /*#__PURE__*/React.createElement("div", {
      className: "pad",
      style: {
        paddingTop: 4
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "kz-headline-sm",
      style: {
        color: "var(--color-text-muted)"
      }
    }, "March 12, 2025"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 2
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "kz-headline-md",
      style: {
        color: "var(--color-on-background)"
      }
    }, "Hi, Maya"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 6
      }
    }, /*#__PURE__*/React.createElement(IconButton, {
      name: "Bell",
      color: "var(--color-on-background)"
    }), /*#__PURE__*/React.createElement(IconButton, {
      name: "Settings",
      color: "var(--color-on-background)"
    }))), /*#__PURE__*/React.createElement("button", {
      onClick: () => go("health"),
      style: {
        display: "flex",
        alignItems: "center",
        gap: 6,
        background: "none",
        border: "none",
        padding: "14px 0 4px",
        cursor: "pointer"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "AiSparkleRounded",
      size: 20,
      color: "var(--violet)"
    }), /*#__PURE__*/React.createElement("span", {
      className: "kz-title-sm",
      style: {
        color: "var(--color-on-background)"
      }
    }, "Kai's insight for today"), /*#__PURE__*/React.createElement(Icon, {
      name: "ChevronRight",
      size: 20,
      color: "var(--color-on-background)"
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 16,
        overflowX: "auto",
        padding: "12px 20px 20px"
      }
    }, MEMBERS.map(m => /*#__PURE__*/React.createElement("button", {
      key: m.name,
      onClick: () => go("health"),
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 8,
        background: "none",
        border: "none",
        cursor: "pointer",
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: "relative"
      }
    }, /*#__PURE__*/React.createElement(Avatar, {
      name: m.name,
      size: 62,
      ring: m.me
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        position: "absolute",
        bottom: -4,
        right: -4,
        background: "var(--color-surface)",
        border: "1px solid var(--color-border)",
        borderRadius: 999,
        padding: "1px 6px",
        fontFamily: "var(--font-sans)",
        fontWeight: 700,
        fontSize: 11,
        color: "var(--color-primary)"
      }
    }, m.score)), /*#__PURE__*/React.createElement("span", {
      className: "kz-label-sm",
      style: {
        color: "var(--color-on-background)",
        letterSpacing: 0
      }
    }, m.name.split(" ")[0]))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 8,
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 62,
        height: 62,
        borderRadius: 999,
        border: "2px dashed var(--color-outline-variant)",
        display: "grid",
        placeItems: "center"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "Plus",
      size: 24,
      color: "var(--color-text-muted)"
    })), /*#__PURE__*/React.createElement("span", {
      className: "kz-label-sm",
      style: {
        color: "var(--color-text-muted)",
        letterSpacing: 0
      }
    }, "Add"))), /*#__PURE__*/React.createElement("div", {
      className: "pad stack",
      style: {
        gap: 16,
        paddingBottom: 24
      }
    }, /*#__PURE__*/React.createElement(Card, {
      style: {
        background: "linear-gradient(150deg,#6E40F3,#5338A0 62%,#201839)",
        border: "none",
        color: "#fff"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 18
      }
    }, /*#__PURE__*/React.createElement(ScoreRing, {
      score: 82
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "kz-title-md",
      style: {
        color: "#fff"
      }
    }, "Your health looks steady"), /*#__PURE__*/React.createElement("div", {
      className: "kz-body-sm",
      style: {
        color: "rgba(255,255,255,.8)",
        marginTop: 4
      }
    }, "Up 3 points this week. Sleep is your biggest gain."), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 12
      }
    }, /*#__PURE__*/React.createElement(Button, {
      size: "sm",
      mode: "contained",
      onClick: () => go("health"),
      style: {
        background: "var(--aquamarine)",
        color: "var(--dark-plum)",
        boxShadow: "none"
      }
    }, "See breakdown"))))), /*#__PURE__*/React.createElement(Banner, {
      tone: "ai",
      title: "2 documents ready to review",
      message: "Kai tagged your latest labs and found a trend.",
      action: "Review",
      onAction: () => go("documents")
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "baseline",
        marginBottom: 6
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "kz-title-md",
      style: {
        color: "var(--color-on-background)"
      }
    }, "Upcoming"), /*#__PURE__*/React.createElement("a", {
      className: "kz-label-md",
      onClick: () => go("documents"),
      style: {
        cursor: "pointer"
      }
    }, "See all")), /*#__PURE__*/React.createElement(Card, {
      style: {
        padding: 8
      }
    }, /*#__PURE__*/React.createElement(ListItem, {
      icon: "Calendar",
      iconTone: {
        bg: "var(--light-lilac)",
        fg: "var(--violet)"
      },
      title: "Dr. Alvarez \u2014 Cardiology",
      subtitle: "Tomorrow \xB7 10:30 AM",
      trailing: /*#__PURE__*/React.createElement(Badge, {
        tone: "violet"
      }, "Soon"),
      onClick: () => {}
    }), /*#__PURE__*/React.createElement(ListItem, {
      icon: "Pill",
      iconTone: {
        bg: "var(--cyan-100)",
        fg: "var(--cyan-400)"
      },
      title: "Refill Lisinopril",
      subtitle: "3 days left",
      onClick: () => {}
    }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "kz-title-md",
      style: {
        color: "var(--color-on-background)",
        marginBottom: 6
      }
    }, "From your feed"), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(Tag, {
      label: "Heart health",
      color: "var(--sea-green)",
      style: {
        marginBottom: 10
      }
    }), /*#__PURE__*/React.createElement("div", {
      className: "kz-title-sm",
      style: {
        color: "var(--color-text)"
      }
    }, "Small daily walks lower blood pressure"), /*#__PURE__*/React.createElement("div", {
      className: "kz-body-sm",
      style: {
        color: "var(--color-text-muted)",
        marginTop: 4
      }
    }, "A new review of 27 studies suggests 20 minutes a day makes a measurable difference.")))));
  }

  /* ---------- KAI CHAT ---------- */
  function Kai() {
    const [msgs, setMsgs] = React.useState([{
      role: "assistant",
      text: "Hi Maya — I pulled your March lab results. Ask me anything about them."
    }, {
      role: "user",
      text: "What changed since January?"
    }, {
      role: "assistant",
      text: "Your LDL cholesterol dropped 14 points to 118 mg/dL — that's back in the healthy range. Vitamin D is still slightly low."
    }]);
    const [val, setVal] = React.useState("");
    const send = () => {
      if (!val.trim()) return;
      setMsgs(m => [...m, {
        role: "user",
        text: val
      }, {
        role: "assistant",
        text: "Good question — give me a moment to check your records…"
      }]);
      setVal("");
    };
    return /*#__PURE__*/React.createElement("div", {
      className: "body",
      style: {
        display: "flex",
        flexDirection: "column"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "pad",
      style: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        paddingBottom: 12
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 40,
        height: 40,
        borderRadius: 999,
        background: "var(--light-lilac)",
        display: "grid",
        placeItems: "center"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "Kai",
      size: 26,
      color: "var(--violet)"
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "kz-title-md",
      style: {
        color: "var(--color-on-background)"
      }
    }, "Kai"), /*#__PURE__*/React.createElement("div", {
      className: "kz-label-sm",
      style: {
        color: "var(--success)",
        letterSpacing: 0
      }
    }, "\u25CF Online \xB7 Claude")), /*#__PURE__*/React.createElement(IconButton, {
      name: "DotsVertical",
      color: "var(--color-on-background)"
    })), /*#__PURE__*/React.createElement("div", {
      className: "pad stack",
      style: {
        gap: 14,
        flex: 1,
        paddingBottom: 12
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 8,
        flexWrap: "wrap",
        justifyContent: "center"
      }
    }, /*#__PURE__*/React.createElement(MemoryChip, {
      label: "Allergic to penicillin"
    }), /*#__PURE__*/React.createElement(MemoryChip, {
      label: "Family history: diabetes"
    })), msgs.map((m, i) => /*#__PURE__*/React.createElement(ChatBubble, {
      key: i,
      role: m.role
    }, m.text))), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: "10px 16px",
        borderTop: "1px solid var(--color-border)",
        display: "flex",
        alignItems: "center",
        gap: 8,
        background: "var(--color-surface)"
      }
    }, /*#__PURE__*/React.createElement(IconButton, {
      name: "AiAttachment",
      color: "var(--color-text-muted)"
    }), /*#__PURE__*/React.createElement("input", {
      value: val,
      onChange: e => setVal(e.target.value),
      onKeyDown: e => e.key === "Enter" && send(),
      placeholder: "Ask Kai\u2026",
      style: {
        flex: 1,
        border: "none",
        outline: "none",
        background: "var(--color-surface-input)",
        borderRadius: 999,
        padding: "11px 16px",
        font: "inherit",
        fontSize: 15,
        color: "var(--color-on-surface)"
      }
    }), /*#__PURE__*/React.createElement("button", {
      onClick: send,
      style: {
        width: 42,
        height: 42,
        borderRadius: 999,
        background: "var(--color-primary)",
        border: "none",
        display: "grid",
        placeItems: "center",
        cursor: "pointer",
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "Publish",
      size: 20,
      color: "var(--color-on-primary)"
    }))));
  }

  /* ---------- RECORDS ---------- */
  const DOCS = [{
    icon: "FileText",
    tone: {
      bg: "var(--cyan-100)",
      fg: "var(--cyan-400)"
    },
    title: "Lipid panel — LabCorp",
    sub: "Mar 10 · PDF",
    tag: "Lab result",
    tone2: "info"
  }, {
    icon: "Pill",
    tone: {
      bg: "var(--candy-pink-100)",
      fg: "var(--candy-pink-400)"
    },
    title: "Lisinopril 10mg",
    sub: "Active · morning",
    tag: "Medication"
  }, {
    icon: "Bill",
    tone: {
      bg: "var(--yellow-100)",
      fg: "var(--yellow-400)"
    },
    title: "Visit summary — Cardiology",
    sub: "Feb 28 · Note"
  }, {
    icon: "Calendar",
    tone: {
      bg: "var(--light-lilac)",
      fg: "var(--violet)"
    },
    title: "Annual physical",
    sub: "Apr 2 · Event"
  }, {
    icon: "FileText",
    tone: {
      bg: "var(--cyan-100)",
      fg: "var(--cyan-400)"
    },
    title: "MRI report — knee",
    sub: "Jan 18 · PDF"
  }];
  function Records() {
    const [seg, setSeg] = React.useState("Mine");
    const [cat, setCat] = React.useState("All");
    return /*#__PURE__*/React.createElement("div", {
      className: "body pad",
      style: {
        paddingTop: 4
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 12
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "kz-headline-md",
      style: {
        color: "var(--color-on-background)"
      }
    }, "Records"), /*#__PURE__*/React.createElement(IconButton, {
      name: "SortDescending",
      color: "var(--color-on-background)"
    })), /*#__PURE__*/React.createElement(SearchBar, {
      placeholder: "Search records"
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        margin: "14px 0"
      }
    }, /*#__PURE__*/React.createElement(SegmentedControl, {
      options: ["Mine", "Shared with me"],
      value: seg,
      onChange: setSeg
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 8,
        overflowX: "auto",
        paddingBottom: 14
      }
    }, ["All", "Labs", "Meds", "Notes", "Events"].map(c => /*#__PURE__*/React.createElement(Chip, {
      key: c,
      label: c,
      onClick: () => setCat(c),
      tone: cat === c ? {
        bg: "var(--color-primary)",
        fg: "var(--color-on-primary)"
      } : {
        bg: "var(--color-surface-variant)",
        fg: "var(--color-text-muted)"
      }
    }))), /*#__PURE__*/React.createElement(Card, {
      style: {
        padding: 8
      }
    }, DOCS.map((d, i) => /*#__PURE__*/React.createElement(ListItem, {
      key: i,
      icon: d.icon,
      iconTone: d.tone,
      title: d.title,
      subtitle: d.sub,
      trailing: d.tag ? /*#__PURE__*/React.createElement(Badge, {
        tone: d.tone2 || "neutral"
      }, d.tag) : /*#__PURE__*/React.createElement(Icon, {
        name: "ChevronRight",
        size: 20,
        color: "var(--color-outline)"
      }),
      onClick: () => {}
    }))));
  }

  /* ---------- HEALTH PROFILE ---------- */
  const CONTRIB = [{
    icon: "Walk",
    label: "Activity",
    val: "8,240 steps",
    pct: 78,
    tone: "var(--aquamarine)"
  }, {
    icon: "Sleep",
    label: "Sleep",
    val: "7h 20m",
    pct: 88,
    tone: "var(--heather-300)"
  }, {
    icon: "Heart",
    label: "Resting HR",
    val: "62 bpm",
    pct: 70,
    tone: "var(--candy-pink-300)"
  }, {
    icon: "Fire",
    label: "Active energy",
    val: "540 kcal",
    pct: 64,
    tone: "var(--orange-300)"
  }];
  function Health({
    go
  }) {
    const [seg, setSeg] = React.useState("Overall");
    return /*#__PURE__*/React.createElement("div", {
      className: "body"
    }, /*#__PURE__*/React.createElement(TopBar, {
      title: "Health profile",
      onBack: () => go("home"),
      align: "left",
      actions: /*#__PURE__*/React.createElement(IconButton, {
        name: "Share_3",
        color: "var(--color-on-background)"
      })
    }), /*#__PURE__*/React.createElement("div", {
      className: "pad stack",
      style: {
        gap: 16,
        paddingBottom: 24
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "center",
        padding: "8px 0"
      }
    }, /*#__PURE__*/React.createElement(ScoreRing, {
      score: 82,
      size: 168,
      stroke: 14
    })), /*#__PURE__*/React.createElement(SegmentedControl, {
      options: ["Overall", "Activity", "Shared"],
      value: seg,
      onChange: setSeg
    }), /*#__PURE__*/React.createElement(Banner, {
      tone: "ai",
      message: "Sleep consistency drove most of this week's gain. Keep a steady bedtime."
    }), /*#__PURE__*/React.createElement("div", {
      className: "kz-title-md",
      style: {
        color: "var(--color-on-background)"
      }
    }, "Contributors"), /*#__PURE__*/React.createElement("div", {
      className: "stack",
      style: {
        gap: 10
      }
    }, CONTRIB.map(c => /*#__PURE__*/React.createElement(Card, {
      key: c.label,
      style: {
        padding: 14
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 12
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 42,
        height: 42,
        borderRadius: 12,
        background: "var(--color-surface-variant)",
        display: "grid",
        placeItems: "center"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: c.icon,
      size: 22,
      color: c.tone
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between"
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "kz-title-sm",
      style: {
        color: "var(--color-text)"
      }
    }, c.label), /*#__PURE__*/React.createElement("span", {
      className: "kz-label-md",
      style: {
        color: "var(--color-text-muted)"
      }
    }, c.val)), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 8
      }
    }, /*#__PURE__*/React.createElement(ProgressBar, {
      value: c.pct,
      mode: "brand"
    })))))))));
  }

  /* ---------- GROUPS ---------- */
  function Groups() {
    return /*#__PURE__*/React.createElement("div", {
      className: "body pad",
      style: {
        paddingTop: 4
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 12
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "kz-headline-md",
      style: {
        color: "var(--color-on-background)"
      }
    }, "Groups"), /*#__PURE__*/React.createElement(IconButton, {
      name: "Invite",
      color: "var(--color-on-background)"
    })), /*#__PURE__*/React.createElement(Card, {
      style: {
        marginBottom: 16
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 12
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex"
      }
    }, ["Maya Chen", "Dad", "Mom", "Leo"].map((n, i) => /*#__PURE__*/React.createElement("div", {
      key: n,
      style: {
        marginLeft: i ? -12 : 0
      }
    }, /*#__PURE__*/React.createElement(Avatar, {
      name: n,
      size: 40
    })))), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "kz-title-sm",
      style: {
        color: "var(--color-text)"
      }
    }, "Chen Family"), /*#__PURE__*/React.createElement("div", {
      className: "kz-body-sm",
      style: {
        color: "var(--color-text-muted)"
      }
    }, "4 members \xB7 2 shared records")), /*#__PURE__*/React.createElement(Icon, {
      name: "ChevronRight",
      size: 20,
      color: "var(--color-outline)"
    }))), /*#__PURE__*/React.createElement("div", {
      className: "kz-title-md",
      style: {
        color: "var(--color-on-background)",
        marginBottom: 6
      }
    }, "Members"), /*#__PURE__*/React.createElement(Card, {
      style: {
        padding: 8
      }
    }, /*#__PURE__*/React.createElement(ListItem, {
      icon: "User",
      title: "Dad \u2014 Robert Chen",
      subtitle: "Shares: medications, labs",
      trailing: /*#__PURE__*/React.createElement(Tag, {
        label: "Father",
        color: "var(--heather-300)"
      }),
      onClick: () => {}
    }), /*#__PURE__*/React.createElement(ListItem, {
      icon: "User",
      title: "Mom \u2014 Grace Chen",
      subtitle: "Shares: everything",
      trailing: /*#__PURE__*/React.createElement(Tag, {
        label: "Mother",
        color: "var(--candy-pink-300)"
      }),
      onClick: () => {}
    }), /*#__PURE__*/React.createElement(ListItem, {
      icon: "User",
      title: "Leo Chen",
      subtitle: "Shares: immunizations",
      trailing: /*#__PURE__*/React.createElement(Tag, {
        label: "Son",
        color: "var(--sea-green)"
      }),
      onClick: () => {}
    })));
  }

  /* ---------- SHELL ---------- */
  function App() {
    const [tab, setTab] = React.useState("home");
    const [toast, setToast] = React.useState(false);
    React.useEffect(() => {
      if (toast) {
        const t = setTimeout(() => setToast(false), 2200);
        return () => clearTimeout(t);
      }
    }, [toast]);
    const go = t => setTab(t);
    const screens = {
      home: /*#__PURE__*/React.createElement(Home, {
        go: go
      }),
      groups: /*#__PURE__*/React.createElement(Groups, null),
      chat: /*#__PURE__*/React.createElement(Kai, null),
      documents: /*#__PURE__*/React.createElement(Records, null),
      health: /*#__PURE__*/React.createElement(Health, {
        go: go
      })
    };
    const tabValue = tab === "health" ? "home" : tab;
    return /*#__PURE__*/React.createElement("div", {
      className: "kzframe"
    }, /*#__PURE__*/React.createElement("style", null, FRAME_CSS), /*#__PURE__*/React.createElement("div", {
      className: "phone"
    }, /*#__PURE__*/React.createElement("div", {
      className: "screen"
    }, /*#__PURE__*/React.createElement(StatusBar, null), screens[tab], toast && /*#__PURE__*/React.createElement("div", {
      style: {
        position: "absolute",
        left: 20,
        right: 20,
        bottom: 92
      }
    }, /*#__PURE__*/React.createElement(Toast, {
      type: "success",
      message: "Ready to add a document"
    })), /*#__PURE__*/React.createElement(TabBar, {
      value: tabValue,
      onChange: setTab,
      onAdd: () => setToast(true)
    }))));
  }
  window.KaizenApp = App;
}
// The mobile UI kit loads its source separately and owns the #root mount.
// Keep the bundled preview dormant to prevent component cards from mounting
// an unrelated app and to avoid calling createRoot twice in the UI kit.
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/mobile-app/screens.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.FavoriteButton = __ds_scope.FavoriteButton;

__ds_ns.FileActionButton = __ds_scope.FileActionButton;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.LabelButton = __ds_scope.LabelButton;

__ds_ns.ChatBubble = __ds_scope.ChatBubble;

__ds_ns.ChatInput = __ds_scope.ChatInput;

__ds_ns.MemoryChip = __ds_scope.MemoryChip;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.Accordion = __ds_scope.Accordion;

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.DocumentCard = __ds_scope.DocumentCard;

__ds_ns.GroupCard = __ds_scope.GroupCard;

__ds_ns.LineChart = __ds_scope.LineChart;

__ds_ns.ListItem = __ds_scope.ListItem;

__ds_ns.NewsCard = __ds_scope.NewsCard;

__ds_ns.ProgressBar = __ds_scope.ProgressBar;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Alert = __ds_scope.Alert;

__ds_ns.Banner = __ds_scope.Banner;

__ds_ns.BottomSheet = __ds_scope.BottomSheet;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Skeleton = __ds_scope.Skeleton;

__ds_ns.Spinner = __ds_scope.Spinner;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Chip = __ds_scope.Chip;

__ds_ns.DatePicker = __ds_scope.DatePicker;

__ds_ns.DaySelector = __ds_scope.DaySelector;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.InputDropdown = __ds_scope.InputDropdown;

__ds_ns.Picker = __ds_scope.Picker;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.SearchBar = __ds_scope.SearchBar;

__ds_ns.SegmentedControl = __ds_scope.SegmentedControl;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Textarea = __ds_scope.Textarea;

__ds_ns.GoBackButton = __ds_scope.GoBackButton;

__ds_ns.Pagination = __ds_scope.Pagination;

__ds_ns.TabBar = __ds_scope.TabBar;

__ds_ns.Tabs = __ds_scope.Tabs;

__ds_ns.TopBar = __ds_scope.TopBar;

})();
