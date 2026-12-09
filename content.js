//////////// НАЖАТИЯ НА КНОПКИ И ОБРАБОТЧИКИ СОБЫТИЙ
document.addEventListener("keydown", handlerKeydown);
function handlerKeydown(event)
{
    // Сброс записей - Alt Ctrl Shift 1 
    if( event.keyCode == 49 && event.altKey && event.ctrlKey && event.shiftKey )
    { if( confirm("Очистить все записи Guide?") ) { bbkGuide_writeLS( "bbkGuideTABS_SD", "" ); location.reload() } else { navigator.clipboard.writeText( bbkGuide_getLS( "bbkGuideTABS_SD" ) ) } }

    // Шагатель назад
    if( event.keyCode == 27 ) { bbkGuideStepBack(); }

    // Действия для Ctrl + S
    if( event.keyCode == 83 && event.ctrlKey )
    {
        // Добавление новой записи
        if( $("#bbkGuide_AddNewPageField").length )
        { event.preventDefault(); $("#bbkGuide_AddNewPageButton").click() }

        // Сохранение отредактированной записи
        if( $("#bbkGuide_EditNoteField").length )
        { event.preventDefault(); $("#bbkGuide_SaveEditNoteButton").click() }
    }

    // Действия для Enter
    if( event.keyCode == 13 )
    {
        // Добавление вкладки
        if( $("#bbkGuide_NewTabNameField").length ) { event.preventDefault(); $("#bbkGuide_NewTabCreateButton").click() }

        // Переименование вкладки
        if( $("#bbkGuide_RenameTabNameField").length ) { event.preventDefault(); $("#bbkGuide_RenamePageButton").click() }

        // Удаление вкладки
        if( $("#bbkGuide_DeleteTabButton").length ) { event.preventDefault(); $("#bbkGuide_DeleteTabButton").click() }

        // Удаление записи
        if( $("#bbkGuide_DeleteNoteTabButton").length ) { event.preventDefault(); $("#bbkGuide_DeleteNoteTabButton").click() }

        // Нажатие на поисковую выдачу, если найден только один элемент
        if( $(".bbkGuideSearchItem").length == 1 ) { event.preventDefault(); $(".bbkGuideSearchItem").eq(0).click() }
    }
}

let currentNoteIndex = -1;
//// Позволяем поиску не байтить другие скрипты
document.addEventListener('keydown', function(e) {

    // Список символов
	let words = "ЙЦУКЕНГШЩЗХФЫВАПРОЛДЖЭЯЧСМИТЬБЮQWERTYUIOPASDFGHJKLZXCVBNMqwertyuiopasdfghjklzxcvbnmйцукенгшщзхъфывапролджэячсмитьбю1234567890ёЁ~!@#$%^&*()"
    let key = e.key; let isLetterOrNumber = words.includes(key);

    if( !bbkGuideIsTextFieldFocused() && event.keyCode == 71 && bbkGuideGetOneSet("bbkGuidePARAMopenByKey") == "on" )
    {
        bbkGuideShowMainBlock()
    }

    if (!bbkGuideMAINOPEN) return;

    if ( bbkGuideMAINOPEN && !bbkGuideIsTextFieldFocused() && !event.altKey && !event.ctrlKey )
    {
        if ( isLetterOrNumber )
        {
            e.stopImmediatePropagation(); e.preventDefault();

            // Листание кнопками при открытой вкладке
            if( $(".bbkGuideDeleteTabButton").length && bbkGuideGetOneSet("bbkGuidePARAMmodeWASD") == "on" )
            {
                let $notes = $(".bbkGuideNotes"); let totalNotes = $notes.length; if (totalNotes === 0) return;
                if( e.keyCode == 68 ) // D - вперед
                {
                    $notes.hide(); currentNoteIndex = (currentNoteIndex + 1) % totalNotes;
                    $notes.eq(currentNoteIndex).show(); return;
                }
                else if( e.keyCode == 65 ) // A - назад
                {
                    $notes.hide(); currentNoteIndex = (currentNoteIndex - 1 + totalNotes) % totalNotes;
                    $notes.eq(currentNoteIndex).show(); return;
                }
                else if( e.keyCode == 83 ) // S - кликнуть на запись
                {
                    let $currentNote = $notes.eq(currentNoteIndex); $currentNote.click(); return;
                }
                else if( e.keyCode == 87 ) // W - вернуться на главную
                {
                    bbkGuideShowLayer("main"); return;
                }
            }

            if( !$("#bbkGuide_SearchNotesField").length )
            {
                // Поиска еще нет
                bbkGuideShowLayerForSearch()
                $("#bbkGuide_SearchNotesField").val( $("#bbkGuide_SearchNotesField").val() + key )
            }
            else
            {
                $("#bbkGuide_SearchNotesField").focus()
                $("#bbkGuide_SearchNotesField").val( $("#bbkGuide_SearchNotesField").val() + key )
            }
            return false;
        }
    }
}, true);
//////////// НАЖАТИЯ НА КНОПКИ И ОБРАБОТЧИКИ СОБЫТИЙ КОНЕЦ



//////////////////////// СЛОИ
//// Содержимое кнопок управления для записей
const bbkGuideNotesACTIONBUTTONSCONTENT = `
<div class="bbkGuideNotes_ActionButton">
<?xml version="1.0" encoding="UTF-8"?>
<svg class="bbkGuideNotes_ActionButton_EditNoteButton" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="19" height="19"><title>Edit</title><path d="M21,11.5V15H18a3,3,0,0,0-3,3v3H4.5A1.5,1.5,0,0,1,3,19.5V4.5A1.5,1.5,0,0,1,4.5,3h9A1.5,1.5,0,0,0,15,1.5h0A1.5,1.5,0,0,0,13.5,0h-9A4.5,4.5,0,0,0,0,4.5v15A4.5,4.5,0,0,0,4.5,24H16.484a4.5,4.5,0,0,0,3.181-1.317l3.017-3.017A4.5,4.5,0,0,0,24,16.485V11.5A1.5,1.5,0,0,0,22.5,10h0A1.5,1.5,0,0,0,21,11.5Z"/><path d="M17.793,1.793l-12.5,12.5A1,1,0,0,0,5,15v3a1,1,0,0,0,1,1H9a1,1,0,0,0,.707-.293L22.038,6.376a3.379,3.379,0,0,0,.952-3.17A3.118,3.118,0,0,0,17.793,1.793Z"/></svg>
<?xml version="1.0" encoding="UTF-8"?>
<svg class="bbkGuideNotes_ActionButton_DeleteNoteButton" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1" x="0px" y="0px" viewBox="0 0 512 512" xml:space="preserve" width="20" height="20"><title>Delete</title>
<g><path d="M490.667,96c0-17.673-14.327-32-32-32h-80.555C364.632,25.757,328.549,0.13,288,0h-64   c-40.549,0.13-76.632,25.757-90.112,64H53.333c-17.673,0-32,14.327-32,32l0,0c0,17.673,14.327,32,32,32H64v266.667   C64,459.468,116.532,512,181.333,512h149.333C395.468,512,448,459.468,448,394.667V128h10.667   C476.34,128,490.667,113.673,490.667,96z M384,394.667C384,424.122,360.122,448,330.667,448H181.333   C151.878,448,128,424.122,128,394.667V128h256V394.667z"/>
<path d="M202.667,384c17.673,0,32-14.327,32-32V224c0-17.673-14.327-32-32-32s-32,14.327-32,32v128   C170.667,369.673,184.994,384,202.667,384z"/>
<path d="M309.333,384c17.673,0,32-14.327,32-32V224c0-17.673-14.327-32-32-32s-32,14.327-32,32v128   C277.333,369.673,291.66,384,309.333,384z"/>
</g></svg>
</svg>
<?xml version="1.0" encoding="UTF-8"?>
<svg class="bbkGuideNotes_ActionButton_MoveNoteButton" xmlns="http://www.w3.org/2000/svg" id="arrow-circle-down" viewBox="0 0 24 24" width="19" height="19"><title>Move the note</title><g><path d="M22.5,15.5H4.267l1.612-1.64a1.5,1.5,0,1,0-2.14-2.1L.993,14.552a3.515,3.515,0,0,0,0,4.9l2.746,2.793a1.5,1.5,0,0,0,2.14-2.1L4.267,18.5H22.5a1.5,1.5,0,0,0,0-3Z"/><path d="M1.5,8.5H19.733l-1.612,1.64a1.5,1.5,0,1,0,2.14,2.1l2.746-2.793a3.515,3.515,0,0,0,0-4.9L20.261,1.758a1.5,1.5,0,0,0-2.14,2.1L19.733,5.5H1.5a1.5,1.5,0,0,0,0,3Z"/></g></svg>
</div>`.trim().replace(/\n/g, '');

//// Содержимое первого слоя
const INbbkGuideMainPlaceCONTENT = `
<div class="bbkGuideMainPlace_Title">All tabs</div>
<div class="bbkGuide_TopMenu">
   <button id="bbkGuideSearchNotesButton">Search</button>
   <button id="bbkGuideAddNewTabButton">New tab</button>
   <button id="bbkGuideOpenSettingsButton">Settings</button>
   <button id="bbkGuideMainPlace_SomeMoreButton" style="width:132px;">Help</button>
</div>
<div id="bbkGuideMainPlace_TabsPlace"></div>
`

//// Содержимое страницы открытой вкладки
const bbkGuideMainPlaceTABCONTENT = `
<div id="bbkGuideMainPlace_TabName"></div>
<div class="bbkGuide_TopMenu">
   <button id="bbkGuideMainPlace_TabBackButton">Back</button>
   <button class="bbkGuideAddNewPageButton">Add a new note</button>
   <button class="bbkGuideRenameTabPageButton">Rename tab</button>
   <button class="bbkGuideDeleteTabButton" style="width:132px;">Delete</button>
</div>
<div id="bbkGuideMainPlace_PlaceForNotes"></div>
`

//// Содержимое слоя создания новой вкладки
const bbkGuideMainPlaceNEWTABLAYER = `
<div class="bbkGuideMainPlace_Title">Creating a new tab</div>
<div class="bbkGuide_TopMenu">
   <button id="bbkGuideMainPlace_TabBackButton">Back</button>
</div>
<div class="bbkGuideMainPlace_SmallTitle">On this page you can add a new tab. It will appear on the main page.<br>Please try to keep its name within 30 characters. Enter it in the field below:</div>
<input type="text" id="bbkGuide_NewTabNameField" placeholder="New tab" maxlength="30">
<button id="bbkGuide_NewTabCreateButton">Create a tab</button>
`

//// Содержимое слоя для удаления вкладки
const bbkGuideMainPlaceDELETETABLAYER = `
<div class="bbkGuideMainPlace_Title"></div>
<div class="bbkGuide_TopMenu">
   <button id="bbkGuideMainPlace_TabBackButton">Back</button>
</div>
<div class="bbkGuideMainPlace_SmallTitle">If you really want to delete this tab, click the "Delete" button. Be careful, this action cannot be undone.</div>
<button id="bbkGuide_DeleteTabButton">Delete tab</button>
`

//// Содержимое слоя для добавления записи
const bbkGuideMainPlaceADDNEWPAGELAYER = `
<div class="bbkGuideMainPlace_Title">Adding a new note</div>
<div class="bbkGuide_TopMenu">
   <button id="bbkGuideMainPlace_TabBackButton">Back</button>
   <button id="bbkGuideMainPlace_AddCommButton">Add a comment</button>
   <button id="bbkGuideMainPlace_AddAutoCorrect" title="Add this note to text replacement" style="width:180px;">Text replacement</button>
</div>
<textarea id="bbkGuide_AddNewPageField" placeholder="Enter your template in the field. There are no limits on the number of characters or length. Don't worry, you will still be able to edit it.\rIf you want to add text replacement notes, use the buttons below." spellcheck="false"></textarea>
<button id="bbkGuide_AddNewPageButton">Save this note</button>
`

//// Содержимое слоя для переименования вкладки
const bbkGuideMainPlaceRENAMEPAGELAYER = `
<div class="bbkGuideMainPlace_Title">Renaming the tab</div>
<div class="bbkGuide_TopMenu">
   <button id="bbkGuideMainPlace_TabBackButton">Back</button>
</div>
<div class="bbkGuideMainPlace_SmallTitle">Enter a new name for this tab<br>Don't forget, a maximum of 30 characters and no duplicates allowed 🤝</div>
<input type="text" id="bbkGuide_RenameTabNameField" placeholder="New name" maxlength="30" spellcheck="false">
<button id="bbkGuide_RenamePageButton">Save the new name</button>
`

//// Содержимое слоя для редактирование записи
const bbkGuideMainPlaceEDITNOTELAYER = `
<div class="bbkGuideMainPlace_Title">Editing</div>
<div class="bbkGuide_TopMenu">
   <button id="bbkGuideMainPlace_TabBackButton">Back</button>
   <button id="bbkGuideMainPlace_AddCommButton">Add a comment</button>
   <button id="bbkGuideMainPlace_AddAutoCorrect" title="Add this note to text replacement"  style="width:180px;">Text replacement</button>
</div>
<textarea id="bbkGuide_EditNoteField" placeholder="This should be the new content for your template" spellcheck="false"></textarea>
<button id="bbkGuide_SaveEditNoteButton">Save changes</button>
`

//// Содержимое слоя для удаления записи
const bbkGuideMainPlaceDELETENOTELAYER = `
<div class="bbkGuideMainPlace_Title">Deleting a note</div>
<div class="bbkGuide_TopMenu">
   <button id="bbkGuideMainPlace_TabBackButton">Back</button>
</div>
<div class="bbkGuideMainPlace_SmallTitle">If you really want to delete this template, click "Delete"<br>Be careful, you won't be able to get it back</div>
<button id="bbkGuide_DeleteNoteTabButton">Delete</button>
`

//// Содержимое слоя для поиска по записям
const bbkGuideMainPlaceSEARCHLAYER = `
<div class="bbkGuideMainPlace_Title">Search notes</div>
<div id="bbkGuide_SearchResultsCounter">0</div>
<div class="bbkGuide_TopMenu">
   <button id="bbkGuideMainPlace_TabBackButton">Back</button>
   <button id="bbkGuideMainPlace_ClearSearchButton" style="width:160px;">Clear search</button>
   <button id="bbkGuideMainPlace_ShowACButton" title="Find all your text replacement notes" style="width:180px">Text replacement</button>
</div>
<input type="text" id="bbkGuide_SearchNotesField" placeholder="Start typing characters to search, starting from 3 letters" maxlength="30" spellcheck="false" style="margin-top:13px;">
<?xml version="1.0" encoding="utf-8"?>
<svg id="bbkGuide_SearchSaveButton" width="30px" height="30px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><title>Click to\rsave this request</title>
<g><path id="Vector" d="M17 21.0002L7 21M17 21.0002L17.8031 21C18.921 21 19.48 21 19.9074 20.7822C20.2837 20.5905 20.5905 20.2843 20.7822 19.908C21 19.4806 21 18.921 21 17.8031V9.21955C21 8.77072 21 8.54521 20.9521 8.33105C20.9095 8.14 20.8393 7.95652 20.7432 7.78595C20.6366 7.59674 20.487 7.43055 20.1929 7.10378L17.4377 4.04241C17.0969 3.66374 16.9242 3.47181 16.7168 3.33398C16.5303 3.21 16.3242 3.11858 16.1073 3.06287C15.8625 3 15.5998 3 15.075 3H6.2002C5.08009 3 4.51962 3 4.0918 3.21799C3.71547 3.40973 3.40973 3.71547 3.21799 4.0918C3 4.51962 3 5.08009 3 6.2002V17.8002C3 18.9203 3 19.4796 3.21799 19.9074C3.40973 20.2837 3.71547 20.5905 4.0918 20.7822C4.5192 21 5.07899 21 6.19691 21H7M17 21.0002V17.1969C17 16.079 17 15.5192 16.7822 15.0918C16.5905 14.7155 16.2837 14.4097 15.9074 14.218C15.4796 14 14.9203 14 13.8002 14H10.2002C9.08009 14 8.51962 14 8.0918 14.218C7.71547 14.4097 7.40973 14.7155 7.21799 15.0918C7 15.5196 7 16.0801 7 17.2002V21M15 7H9" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>
</svg>
<div id="bbkGuide_SavedSearchesPlace"></div>
<div id="bbkGuide_SearchedNotesPlace"></div>
`

//// Содержимое пустой поисковой выдачи
const bbkGuideMainPlaceSEARCHEMPTYLAYER = `
<div id="bbkGuideMainPlaceSearchEmpty" title="Maybe you should cut back on the requests? Apologize..">Couldn't find anything for your request 🤨</div>
`

//// Содержимое подсказки для 1 поисковой находки
const bbkGuideMainPlaceSEARCHE1ITEMLAYER = `
<div id="bbkGuideMainPlaceSearchItem1">Press <b>Enter</b> to copy this template</div>
`

//// Содержимое слоя для переноса записи в другую вкладку
const bbkGuideMainPlaceMOVENOTELAYER = `
<div class="bbkGuideMainPlace_Title">Moving</div>
<div class="bbkGuide_TopMenu">
   <button id="bbkGuideMainPlace_TabBackButton">Back</button>
</div>
<div class="bbkGuideMainPlace_SmallTitle">Select from the list the tab you want to move the note to<br>Then click "Move"</div>
<select class="bbkGuideTabsDropdown"></select><br>
<button id="bbkGuide_MoveNoteButton">Moving</button>
`

//// Содержимое вкладки, в которой нет шаблонов
const bbkGuideMainPlaceEMPTYTABLAYER = `
<div id="bbkGuideMainPlaceEmptyTabHint">It's kind of empty here, even lonely. Let's add some note or something, to do that click the <b>Add</b> button</div>
`

//// Содержимое слоя с настройками
const bbkGuideMainPlaceSETTINGSLAYER = `
<div class="bbkGuideMainPlace_Title">Settings</div>
<div class="bbkGuide_TopMenu">
   <button id="bbkGuideMainPlace_TabBackButton" style="width:112px;">Back</button>
   <button id="bbkGuideMainPlace_ExportButton" title="Click to download all your notes">Export</button>
   <button id="bbkGuideMainPlace_ImportButton" title="Click to import your notes">Import</button>
   <button id="bbkGuideMainPlace_ImportTabButton" title="Click to import a tab" style="width:150px;">Import tab</button>
</div>
<div id="bbkGuide_SettingsPlace">

   <div class="bbkGuide_SettingsPlace_Block" param="bbkGuidePARAMshowPush">
      <div class="bbkGuide_SettingsPlace_Block_Label">Show notifications</div>
      <div class="bbkGuide_SettingsPlace_Block_Title">Turn off this setting and Guide will only show you notifications about errors. There will be no pushes about inserting a note or importing</div>
      <button class="bbkGuide_SettingsPlace_Block_Tumbler">Off</button>
   </div>

   <div class="bbkGuide_SettingsPlace_Block" param="bbkGuidePARAMopenByKey">
      <div class="bbkGuide_SettingsPlace_Block_Label">Open Guide with the G key</div>
      <div class="bbkGuide_SettingsPlace_Block_Title">Enable this setting so that the Guide window appears not when hovering over the left edge, but when pressing the G key</div>
      <button class="bbkGuide_SettingsPlace_Block_Tumbler">Off</button>
   </div>

   <div class="bbkGuide_SettingsPlace_Block" param="bbkGuidePARAMaddingPoint">
      <div class="bbkGuide_SettingsPlace_Block_Label">Add notes to the end</div>
      <div class="bbkGuide_SettingsPlace_Block_Title">By default, new notes are added to the end of the tab. Turn off this setting and new notes will be added to the beginning of the tab</div>
      <button class="bbkGuide_SettingsPlace_Block_Tumbler">Off</button>
   </div>

   <div class="bbkGuide_SettingsPlace_Block" param="bbkGuidePARAMpikmiTheme">
      <div class="bbkGuide_SettingsPlace_Block_Label">Pink theme 💅</div>
      <div class="bbkGuide_SettingsPlace_Block_Title">If your soul craves a celebration, enable this setting — and Guide will become your pick-me girl</div>
      <button class="bbkGuide_SettingsPlace_Block_Tumbler">Off</button>
   </div>

   <div class="bbkGuide_SettingsPlace_Block" param="bbkGuidePARAMautoExport">
      <div class="bbkGuide_SettingsPlace_Block_Label">Automatic export</div>
      <div class="bbkGuide_SettingsPlace_Block_Title">Enable this setting and when a new note is added, all your notes will be exported automatically. Useful if you frequently clear your cache/cookies</div>
      <button class="bbkGuide_SettingsPlace_Block_Tumbler">Off</button>
   </div>

   <div class="bbkGuide_SettingsPlace_Block" param="bbkGuidePARAMdelayOpen">
      <div class="bbkGuide_SettingsPlace_Block_Label">Open the block with a delay</div>
      <div class="bbkGuide_SettingsPlace_Block_Title">If you often open Guide by accident, enable this mode and there will be a small delay before opening</div>
      <button class="bbkGuide_SettingsPlace_Block_Tumbler">Off</button>
   </div>

   <div class="bbkGuide_SettingsPlace_Block" param="bbkGuidePARAMbackToMain">
      <div class="bbkGuide_SettingsPlace_Block_Label">Return to the main screen</div>
      <div class="bbkGuide_SettingsPlace_Block_Title">Enable this setting if you want to return to the main tabs screen after clicking a note</div>
      <button class="bbkGuide_SettingsPlace_Block_Tumbler">Off</button>
   </div>

   <div class="bbkGuide_SettingsPlace_Block" param="bbkGuidePARAMlinkOpen">
      <div class="bbkGuide_SettingsPlace_Block_Label">Open links</div>
      <div class="bbkGuide_SettingsPlace_Block_Title">This mode will let you go straight to links if they are present in a note. To do this, they must start with https:// or http://.<br>If there are several links in the text, the last one will open</div>
      <button class="bbkGuide_SettingsPlace_Block_Tumbler">Off</button>
   </div>

   <div class="bbkGuide_SettingsPlace_Block" param="bbkGuidePARAMcloseWindowAfterClick">
      <div class="bbkGuide_SettingsPlace_Block_Label">Close the window on click</div>
      <div class="bbkGuide_SettingsPlace_Block_Title">When this mode is enabled, the Guide window will close immediately after you click a note</div>
      <button class="bbkGuide_SettingsPlace_Block_Tumbler">Off</button>
   </div>

   <div class="bbkGuide_SettingsPlace_Block" param="bbkGuidePARAMreduceTransp">
      <div class="bbkGuide_SettingsPlace_Block_Label">Reduce transparency</div>
      <div class="bbkGuide_SettingsPlace_Block_Title">Make the main window background opaque; this helps if the animation lags when opening the window</div>
      <button class="bbkGuide_SettingsPlace_Block_Tumbler">Off</button>
   </div>

   <div class="bbkGuide_SettingsPlace_Block" param="bbkGuidePARAMsmallTabs">
      <div class="bbkGuide_SettingsPlace_Block_Label">Compact tabs</div>
      <div class="bbkGuide_SettingsPlace_Block_Title">Enable this setting to make the tabs on the main screen a bit more compact</div>
      <button class="bbkGuide_SettingsPlace_Block_Tumbler">Off</button>
   </div>

   <div class="bbkGuide_SettingsPlace_Block" param="bbkGuidePARAMmodeWASD">
      <div class="bbkGuide_SettingsPlace_Block_Label">Navigate notes with WASD</div>
      <div class="bbkGuide_SettingsPlace_Block_Title">This setting will let you scroll through notes in tabs using the keys: D — next note, A — previous, S — click the note, W — close the tab</div>
      <button class="bbkGuide_SettingsPlace_Block_Tumbler">Off</button>
   </div>

   <div class="bbkGuide_SettingsPlace_Block" param="bbkGuidePARAMaddSpaceToAC">
      <div class="bbkGuide_SettingsPlace_Block_Label">Add a space</div>
      <div class="bbkGuide_SettingsPlace_Block_Title">Enable this mode so that while using Text replacement, a space is added to it</div>
      <button class="bbkGuide_SettingsPlace_Block_Tumbler">Off</button>
   </div>

   <div class="bbkGuide_SettingsPlace_Block" param="bbkGuidePARAMopenAndBlur">
      <div class="bbkGuide_SettingsPlace_Block_Label">Remove focus on open</div>
      <div class="bbkGuide_SettingsPlace_Block_Title">When the window opens, focus will be removed from all input fields automatically</div>
      <button class="bbkGuide_SettingsPlace_Block_Tumbler">Off</button>
   </div>

</div>
`

//// Содержимое слоя для вкладки помощь в Настройках
const bbkGuideMainPlaceHELPLAYER = `<div class="bbkGuideMainPlace_Title">Help</div>
<div class="bbkGuide_TopMenu">
   <button id="bbkGuideMainPlace_TabBackButton">Back</button>
</div>

<div id="bbkGuide_HelpPlace">

  <div class="bbkGuide_HelpPlace_Block">
  <div class="bbkGuide_HelpPlace_Block_Label">Statistics</div>
  <div class="bbkGuide_HelpPlace_Block_Title">To find out how many notes and clicks on them you have, please click <a id="bbkGuideMailLink">here</a>
  </div>
  </div>

  <div class="bbkGuide_HelpPlace_Block">
  <div class="bbkGuide_HelpPlace_Block_Label">How do I use text replacement?</div>
  <div class="bbkGuide_HelpPlace_Block_Title">It's very easy, just click the Text replacement button when creating or editing a note and specify the phrase you want to replace. To find all your text replacement notes, go to the Search tab</div>
  </div>

  <div class="bbkGuide_HelpPlace_Block">
  <div class="bbkGuide_HelpPlace_Block_Label">But I have other text replacement tool</div>
  <div class="bbkGuide_HelpPlace_Block_Title">If you use other tools for text text replacement, it's better to keep just one to avoid conflicts. (Of course, it's better to keep ours)</div>
  </div>

  <div class="bbkGuide_HelpPlace_Block">
  <div class="bbkGuide_HelpPlace_Block_Label">What can I do with notes?</div>
  <div class="bbkGuide_HelpPlace_Block_Title">You can edit them, delete them, or move them to other tabs. At the bottom of each note there are three buttons for these actions.</div>
  </div>

  <div class="bbkGuide_HelpPlace_Block">
  <div class="bbkGuide_HelpPlace_Block_Label">How do I move tabs?</div>
  <div class="bbkGuide_HelpPlace_Block_Title">It's very simple — both tabs and notes can simply be dragged with the mouse to the desired positions, and Guide will remember their new location.</div>
  </div>

  <div class="bbkGuide_HelpPlace_Block">
  <div class="bbkGuide_HelpPlace_Block_Label">I have a lot of notes, I'll get confused</div>
  <div class="bbkGuide_HelpPlace_Block_Title">To avoid getting confused with your notes, you can add comments to them.
  To do this, on the note editing page click "Add a comment". After that, the characters "~~~" will appear in your note, and everything you write after that line will be a comment.<br>It will be displayed in the gray header of the note and you'll be able to find the note you need faster by eye. Don't worry, it won't be used when you click the note.</div>
  </div>

</div>
`

//// Содержимое кнопки для перехода к посту из поиска
const bbkGuideDopSearchContent = `
<div class="bbkGuideGoToPostFromSearchButton">
<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18"><title>Click to go to the note itself</title><path d="M11.832,24a1.5,1.5,0,0,1-1.061-2.561l7.672-7.671a2.5,2.5,0,0,0,0-3.536L10.771,2.561A1.5,1.5,0,0,1,12.893.439l7.671,7.672a5.5,5.5,0,0,1,0,7.778l-7.671,7.672A1.5,1.5,0,0,1,11.832,24Z"/><path d="M2.287,24a1.5,1.5,0,0,1-1.06-2.561l9.085-9.085a.5.5,0,0,0,0-.708L1.227,2.561A1.5,1.5,0,0,1,3.348.439l9.086,9.086a3.507,3.507,0,0,1,0,4.949L3.348,23.561A1.5,1.5,0,0,1,2.287,24Z"/></svg>
</div>
`.trim().replace(/\n/g, '');


//// Кнопка экспортировать вкладку
const bbkGuideExpTabContent = `<div class="bbkGuideExpTabIcon"><?xml version="1.0" encoding="utf-8"?>
<svg width="18px" height="18px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><title>Click to export this tab</title>
<path d="M13 11L21.2 2.80005" stroke="#292D32" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M22 6.8V2H17.2" stroke="#292D32" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M11 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22H15C20 22 22 20 22 15V13" stroke="#292D32" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg></div>`



//// Главный блок
const INbbkGuideMainPlace = document.createElement('div');
INbbkGuideMainPlace.id = 'bbkGuideMainPlace';
document.body.appendChild(INbbkGuideMainPlace);
INbbkGuideMainPlace.addEventListener('contextmenu', function(e) { e.preventDefault() });

//// Уведомление
const INbbkGuidePushDiv = document.createElement('div');
INbbkGuidePushDiv.id = 'bbkGuidePushDiv';
INbbkGuidePushDiv.innerHTML = "Текст уведомления";
document.body.appendChild(INbbkGuidePushDiv);

//// Подложка главного блока
const INbbkGuideMainPlaceCover = document.createElement('div');
INbbkGuideMainPlaceCover.id = 'bbkGuideMainPlaceCover';
document.body.appendChild(INbbkGuideMainPlaceCover);

//// Триггер для открытия
const INbbkGuideMainPlaceTrigger = document.createElement('div');
INbbkGuideMainPlaceTrigger.id = 'bbkGuideMainPlaceTrigger';
document.body.appendChild(INbbkGuideMainPlaceTrigger);
let tempstopper = false
$("#bbkGuideMainPlaceTrigger").bind("mouseover", function(){
    if( !tempstopper && bbkGuideGetOneSet("bbkGuidePARAMopenByKey") == "off" && window.getSelection().toString() == "" ){ bbkGuideShowMainBlock(); tempstopper = true; setTimeout( () => { tempstopper = false }, 300 ) }
})

$("#bbkGuideMainPlaceCover").bind("mouseover", function(){
    if( !tempstopper && bbkGuideGetOneSet("bbkGuidePARAMopenByKey") == "off" ){ bbkGuideShowMainBlock(); tempstopper = true; setTimeout( () => { tempstopper = false }, 300 ) }
})

$("#bbkGuideMainPlaceCover").bind("click", function(){
    if( bbkGuideGetOneSet("bbkGuidePARAMopenByKey") == "on" ) { bbkGuideShowMainBlock() }
})

//// Подсказка у левого края (только при первом запуске)
let INbbkGuideHintBlock = null;

async function bbkGuideShowHintIfFirstTime()
{
    // Проверяем, видел ли пользователь подсказку
    const seen = await chrome.storage.local.get("bbkGuideHintSeen");
    if( seen.bbkGuideHintSeen ) return;

    // Создаём блок
    INbbkGuideHintBlock = document.createElement('div');
    INbbkGuideHintBlock.id = 'bbkGuideHintBlock';
    INbbkGuideHintBlock.innerHTML = '<span class="bbkGuideHintArrow" style="margin-left:-4px;">‹</span>';

    INbbkGuideHintBlock.title = 'Hover the cursor over the left edge to open the Guide';
    document.body.appendChild(INbbkGuideHintBlock);
}

// chrome.storage.local.remove("bbkGuideHintSeen")
//////////////////////// СЛОИ КОНЕЦ






//////////////////////// ПРИМЕНЕНИЕ НАСТРОЕК
//// Стандартные настройки
const bbkGuideDefaultSettings = [
    "bbkGuidePARAMopenByKey","off",
    "bbkGuidePARAMdelayOpen","off",
    "bbkGuidePARAMbackToMain","off",
    "bbkGuidePARAMmodeOfClickToNote","off",
    "bbkGuidePARAMcloseWindowAfterClick","on",
    "bbkGuidePARAMreduceTransp","off",
    "bbkGuidePARAMsmallTabs","off",
    "bbkGuidePARAMinvers","off",
    "bbkGuidePARAMsearchWithTheme","off",
    "bbkGuidePARAMlinkOpen","off",
    "bbkGuidePARAMmodeWASD","off",
    "bbkGuidePARAMaddSpaceToAC","off",
    "bbkGuidePARAMpasteForSD","off",
    "bbkGuidePARAMopenAndBlur","off",
    "bbkGuidePARAMpikmiTheme","off",
    "bbkGuidePARAMshowPush","on",
    "bbkGuidePARAMaddingPoint","on",
    "bbkGuidePARAMautoExport","off"
];
let bbkGuideSettings = [];
let bbkGuideSavedSearches = "";

//// Получение определенной настройки
function bbkGuideGetOneSet( sname )
{ let temp; for( let i = 0; i < bbkGuideSettings.length; i ++ ) { if( sname == bbkGuideSettings[i] ) { temp = bbkGuideSettings[i + 1]; break } } return temp }

//// Изменение определенной настройки
function bbkGuideChangeOneSet( sname )
{
    let temp; let ind; ind = bbkGuideSettings.indexOf( sname ) + 1; temp = bbkGuideSettings[ind];
    if( temp == "off" )
    {
        bbkGuideSettings[ind] = "on"; bbkGuide_writeLS("bbkGuideSettings_SD", JSON.stringify(bbkGuideSettings)); bbkGuideShowPush("Setting enabled","good")
        $(".bbkGuide_SettingsPlace_Block[param=" + sname + "]").find(".bbkGuide_SettingsPlace_Block_Tumbler").css({"background":"black", "color":"white"});
        $(".bbkGuide_SettingsPlace_Block[param=" + sname + "]").find(".bbkGuide_SettingsPlace_Block_Tumbler").text("On")
    }
    else
    {
        bbkGuideSettings[ind] = "off"; bbkGuide_writeLS("bbkGuideSettings_SD", JSON.stringify(bbkGuideSettings)); bbkGuideShowPush("Setting disabled","norm")
        $(".bbkGuide_SettingsPlace_Block[param=" + sname + "]").find(".bbkGuide_SettingsPlace_Block_Tumbler").css({"background":"rgb(230,230,230)", "color":"black"})
        $(".bbkGuide_SettingsPlace_Block[param=" + sname + "]").find(".bbkGuide_SettingsPlace_Block_Tumbler").text("Off")
    }
}
//////////////////////// ПРИМЕНЕНИЕ НАСТРОЕК КОНЕЦ






//////////// ДАННЫЕ
const bbkGuideDeafualtTabs = [["Howdy! 🚀","Hey there! This extension is here to help you conveniently store your notes and access them on any page across the internet.\n\nDo you often find yourself using the same phrases over and over in your work?\nLooking for autocorrect to speed up your text input?\nWant to keep your notes organized in a way that works for you?\n\nGuide is the perfect fit for all of that! In this tab, you can learn about the main features, and if you still have any questions, feel free to check out the Help section — we're happy to lend a hand.","Here's how Guide works — it's really simple!\nYou create the tabs you need and add your notes to them.\nTo copy a note, just click on it.\nYou can also delete a note or edit it whenever you like using buttons at the bottom.\n~~~\nHow does it work?","Text replacement in Guide automatically replaces a trigger word with a full template while you type. \nTo create a rule, open a template, click the Text replacement button, and add a line like \"Text replacement: your_trigger_word\" at the end. \nSave it, and from then on, whenever you type that trigger in any text field on a page, it instantly expands into the full template text. You can find all your Text replacement rules in the Search tab by clicking Text replacement.\n~~~\nHow does text replacement work?","You can rearrange tabs and the notes within them — just drag them with your mouse to the desired place, and Guide will remember a new position\n~~~\nCan I rearrange tabs and notes?","You can add a comment to each note, just click the \"Add a comment\" button. The comment will be displayed in a gray banner at the top of the note\n~~~\nAdding a comment is very simple","If you'd like to share your notes with your friends, that's easy too! You can use the Export feature to share all of your notes at once, or just a specific tab — whichever works best for you.\n~~~\nHow can I share?","Don't forget to check out the Settings and Help sections — you'll find plenty of useful stuff there 💖"],["Text Replacement","I'll send you the answer to this question by email ___\n~~~\nText replacement: aanswer","Good afternoon, I'm writing to you regarding \n~~~\nText replacement: qquestion"],["Thanks","Glad to see your issue has been resolved. If you have any further questions, please write to us 🤝","I'm happy I could answer your questions. If new ones come up, feel free to write to us 👌","Okay, reach out if any other questions come up, we'll be glad to help.","Got it. If you have any other questions about how the platform works, let me know — we're always here."],["Disagree with decision","I understand the decision doesn't suit you, but unfortunately, it is final.","I understand your frustration; I would feel the same in your position. Unfortunately, at this stage, this is the only solution I can offer.","I'm sincerely sorry the option didn't work for you. I double-checked everything once more — unfortunately, there are no other solutions under our rules.","Thank you for sharing your opinion. I understand your position, but unfortunately, this is the final decision on the request.","On my part, I did everything I could. Unfortunately, this is the final decision.","I understand the decision doesn't suit you, but I rechecked the information — unfortunately, there are no alternatives."],["Clearly dissatisfied","I understand your disappointment; this situation is really unpleasant.","I would be frustrated in your place too. You can be understood.","I agree, the situation is extremely unfortunate. I'm sorry you had to face this.","That's really unpleasant. Thank you for explaining everything.","I'm very sorry you've encountered this situation. Let's figure it out together.","I understand this disrupted your plans. I'm sincerely sorry this happened."],["Long waiting","Sorry for the long wait for a response. We're currently receiving a large number of requests, so the response time has increased.","We understand your frustration with this situation and want to assure you — we regularly work on improving our service and listen to users. We approach each issue individually. Your issue takes time to resolve.","Many new products and features have appeared, so we're receiving more requests, and wait times have increased. I understand you want a resolution as quickly as possible. That's why we're hiring new support staff and adding extra shifts so you and other users don't have to wait so long.","We understand your question is very important and you want a resolution. We're trying to resolve it as quickly as possible. As soon as we have information, we'll let you know right away!","Resolving the issue requires communication between our platform and the delivery service. We're doing everything possible to sort this out faster. Once we hear back from the delivery service, we'll let you know immediately."],["Request data","To help you, could you please provide the following information:\n1. Order number\n2. Screenshot of the issue\n3. Date and time when it occurred","Please send a screenshot of the error and the order number — we'll look into it.","Could you clarify the details? Without this information, we won't be able to help you."],["Transfer to another team","Thank you for reaching out. Your question is outside my scope of responsibility — I'm transferring it to the relevant team. They will contact you shortly.","I've passed your request to the specialized team. Expect a response within 24 hours.","This issue is handled by a different team. I'm forwarding your request to them."],["Waiting for reply","We've sent a request to the relevant team. As soon as we receive a response, we'll get back to you immediately.","We're waiting for a response from the delivery service. Thank you for your patience.","We've sent a query and are waiting for a response. As soon as we have news, we'll write to you.\n"],["Escalation","Your issue has been escalated to a specialist. They will review it and respond to you.","I've forwarded your request to a senior specialist for a more detailed review."],["Farewell","Thank you for reaching out! If you have any other questions, feel free to write to us. Have a great day! 😊","Have a great day and only positive experiences! 👋","Thanks for your message. Take care!"],["Apologies","I'm sincerely sorry for the inconvenience. We'll do our best to resolve your issue as quickly as possible.","I apologize for the inconvenience caused. Let's sort this out together.","I'm very sorry you had to face this. We'll figure it out."],["Clarification","Could you please clarify what exactly went wrong? This will help me understand the situation better.","Please describe the issue in more detail so I can help you faster.","Could you provide more details? The more information, the faster we can help."],["My tab","Yes, this is yours. No one else's, you can do whatever you want with it, and with the others too."]];
var bbkGuideMAINOPEN = false
//// Подгружаем вкладки
var bbkGuideTABS_SD = ""
//// Подгружаем количество кликов
var bbkGuideCLICKSCOUNT = 0
//////////// ДАННЫЕ КОНЕЦ






//////////////////////// АВТОЗАМЕНА
var bbkGuideAC_MASS = []
//// Обновляем данные для автозамены
function bbkGuideRefreshAC()
{
    bbkGuideAC_MASS = []
    let tabsArray = JSON.parse(bbkGuideTABS_SD); let tex = ""; let azteg = "";
    tabsArray.forEach(tab => {
        if (tab && Array.isArray(tab) && tab.length > 0) {
            let notes = tab.slice(1);
            notes.forEach((note, noteIndex) => {
                if( note.indexOf("~~~") !== -1 && note.indexOf("Text replacement:") !== -1)
                {
                    tex = bbkGuideStristr( note, "~~~", true ).trim()
                    azteg = bbkGuideStristr( note, "Text replacement:" ).replace("Text replacement:","").trim()
                    bbkGuideAC_MASS.push(azteg); bbkGuideAC_MASS.push(tex);
                }
            });
        }
    });
}

//// Сама автозамена
function bbkGuideAC(event)
{
    let textarea = event.target;
    if ($(textarea).closest('#bbkGuideMainPlace').length > 0) { return; }
    let currentValue = textarea.value;
    let cursorPos = textarea.selectionStart;
    if (event.inputType && (
        event.inputType === 'deleteContentBackward' ||
        event.inputType === 'deleteContentForward' ||
        event.inputType === 'deleteWordBackward' ||
        event.inputType === 'deleteWordForward' ||
        event.inputType === 'deleteSoftLineBackward' ||
        event.inputType === 'deleteSoftLineForward' ||
        event.inputType === 'deleteHardLineBackward' ||
        event.inputType === 'deleteHardLineForward' ||
        event.inputType === 'deleteByCut' ||
        event.inputType === 'deleteByDrag'
    )) { return; }
    for (let i = 0; i < bbkGuideAC_MASS.length - 1; i = i + 2) {
        let pattern = bbkGuideAC_MASS[i];
        let replacement = bbkGuideAC_MASS[i+1];
        let textBeforeCursor = currentValue.substring(0, cursorPos);
        if (textBeforeCursor.endsWith(pattern)) {
            let startPos = cursorPos - pattern.length;
            let charBefore = startPos > 0 ? currentValue.charAt(startPos - 1) : '';
            let charAfter = cursorPos < currentValue.length ? currentValue.charAt(cursorPos) : '';
            let isWordBoundaryBefore = /^[\s,.;:!?()\[\]{}\-–—"']?$/.test(charBefore);
            let isWordBoundaryAfter = /^[\s,.;:!?()\[\]{}\-–—"']?$/.test(charAfter);
            if ((startPos === 0 || isWordBoundaryBefore) && isWordBoundaryAfter) {
                textarea.setSelectionRange(startPos, cursorPos);
                if( bbkGuideGetOneSet("bbkGuidePARAMaddSpaceToAC") == "on" )
                { document.execCommand('insertText', false, replacement + " ") }
                else { document.execCommand('insertText', false, replacement) }
                bbkGuideShowPush("Successfully replaced the phrase «" + pattern + "»", "good");
                bbkGuideCountOneClick();
                break;
            }
        }
    }
}
document.addEventListener('input', function(event) {
    let target = event.target;
    let isTextField = target.matches('textarea, input[type="text"], input:not([type]), input[type="search"], input[type="email"], input[type="password"], input[type="tel"], input[type="url"]');
    let isNotInMainPlace = $(target).closest('#bbkGuideMainPlace').length === 0;
    if (isTextField && isNotInMainPlace && bbkGuideAC_MASS.length > 1) { bbkGuideAC(event); }
});
//////////////////////// АВТОЗАМЕНА КОНЕЦ






//////////////////////// ПРИКЛАДНЫЕ ФУНКЦИИ
//// Кэш в памяти
const bbkGuideCache = {};
let bbkGuideCacheReady = false;

//// Синхронное чтение — из кэша
function bbkGuide_getLS( name )
{
    if( bbkGuideCache[ name ] === undefined ) { bbkGuideCache[ name ] = ""; }
    return bbkGuideCache[ name ];
}

//// Синхронная запись — в кэш + асинхронно в chrome.storage
function bbkGuide_writeLS( name, cont )
{
    bbkGuideCache[ name ] = cont;
    chrome.storage.local.set({ [ name ]: cont });
}

//// Однократная загрузка всех данных из chrome.storage в кэш
async function bbkGuidePreloadCache()
{
    const all = await chrome.storage.local.get( null );
    for( let key of Object.keys( all ) ) { bbkGuideCache[ key ] = all[ key ]; }
    bbkGuideCacheReady = true;
}

//// Прибавляем клик
function bbkGuideCountOneClick()
{ bbkGuideCLICKSCOUNT++; bbkGuide_writeLS("bbkGuideCLICKSCOUNT_SD", bbkGuideCLICKSCOUNT) }

//// Проверяем наличие вкладки
function bbkGuideHasTab(tabName)
{ return JSON.parse(bbkGuide_getLS("bbkGuideTABS_SD")).some(t => t && t[0] && t[0] === tabName); }

//// Удобная обрезка sristr
function bbkGuideStristr( haystack, needle, bool ) {	var pos = 0; pos = haystack.toLowerCase().indexOf( needle.toLowerCase() ); if( pos == -1 ){return false;} else{if( bool ){return haystack.substr( 0, pos ); } else{ return haystack.slice( pos );}}}

//// Выделение текста
function bbkGuideSelectTextByContent(textareaId, textToSelect)
{
    let textarea = document.getElementById(textareaId); let content = textarea.value; let startIndex = content.indexOf(textToSelect);
    if (startIndex !== -1) { const endIndex = startIndex + textToSelect.length; textarea.focus(); textarea.setSelectionRange(startIndex, endIndex); }
}

//// Проверяем фокус
function bbkGuideIsTextFieldFocused()
{ let activeElement = document.activeElement; let textInputTypes = ['text', 'password', 'email', 'search', 'tel', 'url', 'textarea']; return ( activeElement && ( (activeElement.tagName === 'INPUT' && textInputTypes.includes(activeElement.type)) || activeElement.tagName === 'TEXTAREA' ) ); }

//// Экспорт записей
function bbkGuideExportAll()
{
    let data = bbkGuide_getLS("bbkGuideTABS_SD");
    if (!data || data === "[]") { bbkGuideShowPush("Нет данных для экспорта", "bad"); return; }
    let fileContent = data; let blob = new Blob([fileContent], { type: 'text/plain;charset=utf-8' });
    let url = URL.createObjectURL(blob); let link = document.createElement('a'); link.href = url;
    link.download = 'Сохраненные данные Guide 2.0.txt'; document.body.appendChild(link); link.click();
    document.body.removeChild(link); URL.revokeObjectURL(url);
    bbkGuideShowPush("Данные успешно экспортированы", "good");
}

//// Импорт записей
function bbkGuideImportAll()
{
    let input = document.createElement('input'); input.type = 'file'; input.accept = '.txt';
    input.onchange = function(e) {
        let file = e.target.files[0];
        if (!file) return;
        let reader = new FileReader();
        reader.onload = function(event) {
            try {
                let fileContent = event.target.result;
                let data = JSON.parse(fileContent);
                let importedData;
                if (Array.isArray(data)) { importedData = data; }
                else if (data && typeof data === 'object' && !Array.isArray(data)) {
                    let keys = Object.keys(data);
                    keys.sort((a, b) => {
                        let numA = parseInt(a, 10);
                        let numB = parseInt(b, 10);
                        if (!isNaN(numA) && !isNaN(numB)) { return numA - numB; }
                        return a.localeCompare(b, undefined, {numeric: true});
                    });
                    importedData = [];
                    for (let key of keys)
                    { let value = data[key]; if (Array.isArray(value)) { importedData.push(value); } }
                    if (importedData.length === 0) { throw new Error("Failed to extract data from the object"); }
                } else { throw new Error("Unsupported format"); }

                if (!importedData.every(tab => Array.isArray(tab) && tab.length > 0 && typeof tab[0] === 'string')) { throw new Error("Некорректная структура данных"); }
                let tabsCount = importedData.length;
                let notesCount = importedData.reduce((sum, tab) => sum + Math.max(0, tab.length - 1), 0);
                bbkGuide_writeLS("bbkGuideTABS_SD", JSON.stringify(importedData));
                bbkGuideTABS_SD = bbkGuide_getLS("bbkGuideTABS_SD");
                bbkGuideShowPush(`Imported ${tabsCount} tabs`, "good");
            } catch (error) {
                bbkGuideShowPush(`Error: ${error.message}`, "bad");
            }
        };
        reader.readAsText(file);
    };
    input.click();
}

function bbkGuideClearMem()
{
    let keysToKeep = ['bbkGuideTABS_SD', 'bbkSelDlvFavoriteThemesSaved', 'bbkGuideSettings_SD']; let freedMemory = 0; let clearedKeys = [];
    chrome.storage.local.get( null ).then( (allData) => {
        for ( let key of Object.keys(allData) )
        {
            if (!keysToKeep.includes(key))
            {
                let value = allData[key];
                let str = typeof value === 'string' ? value : JSON.stringify( value );
                let dataSize = new Blob([str]).size;
                freedMemory += dataSize;
                clearedKeys.push(key);
                chrome.storage.local.remove( key );
                delete bbkGuideCache[ key ];
            }
        }

        if (clearedKeys.length > 0)
        { let freedKB = (freedMemory / 1024).toFixed(2); let message = `Отлично, вы освободили: ${freedKB} КБ`; bbkGuideShowPush(message, "good"); } else { bbkGuideShowPush("Все, что могли, уже подчистили", "norm"); }
    });
}

//// Открываем определенную вкладку и запись
function bbkGuideOpenNeedTab( tabname, notepos )
{ bbkGuideShowLayer( tabname ); setTimeout( () => { document.querySelectorAll('#bbkGuideMainPlace_PlaceForNotes .bbkGuideNotes')[notepos-1]?.scrollIntoView({behavior: 'smooth'}) }, 400 ) }
//////////////////////// ПРИКЛАДНЫЕ ФУНКЦИИ КОНЕЦ






//////////////////////// ПОКАЗЫВАЕМ / ЗАКРЫВАЕМ ОКОШКО
function bbkGuideShowMainBlock()
{
    let temp = 10;
    if( !bbkGuideMAINOPEN )
    {

        // Скрываем подсказку и запоминаем, что пользователь её видел
        if( INbbkGuideHintBlock )
        {
            INbbkGuideHintBlock.classList.add("bbkGuideHintHidden");
            // Убираем из DOM через 400мс (после анимации)
            setTimeout(() => {
                if( INbbkGuideHintBlock ) {
                    INbbkGuideHintBlock.remove();
                    INbbkGuideHintBlock = null;
                }
            }, 400);
        }
        // Записываем флаг в storage, чтобы больше не показывать
        chrome.storage.local.set({ bbkGuideHintSeen: true });

        if( bbkGuideGetOneSet("bbkGuidePARAMopenAndBlur") == "on" ) { $("*").blur() }
        if( bbkGuideGetOneSet("bbkGuidePARAMdelayOpen") == "on" ) { temp = 700; }
        setTimeout( () => {
            if( $("#bbkGuideMainPlaceTrigger").is(':hover') || bbkGuideGetOneSet("bbkGuidePARAMopenByKey") == "on" ){
                bbkGuideMAINOPEN = true
                $("#bbkGuideMainPlace").css("transform","translateX(620px)");
                setTimeout( () => { $("#bbkGuideMainPlace").css("pointer-events","auto"); }, 230 )
                $("#bbkGuideMainPlaceCover").css({"opacity":"1", "pointer-events":"auto"})
            }
        }, temp )
    }
    else
    {
        bbkGuideMAINOPEN = false
        $("#bbkGuideMainPlace").css("transform","translate3d(0px, 0, 0)")
        $("#bbkGuideMainPlaceCover").css({"opacity":"0", "pointer-events":"none"})
        setTimeout( () => { $("#bbkGuideMainPlace").css("pointer-events","none"); }, 230 )
    }
}
//////////////////////// ПОКАЗЫВАЕМ / ЗАКРЫВАЕМ ОКОШКО КОНЕЦ





/////////////////////// ЭКСПОРТ ВКЛАДКИ
function bbkGuideExpTab( tabname )
{
    let tabs = JSON.parse(bbkGuide_getLS("bbkGuideTABS_SD") || "[]");
    let tab = tabs.find(t => t && t[0] && t[0].toLowerCase() === tabname.toLowerCase());
    if (!tab) return bbkGuideShowPush("Не найдено", "bad");

    let blob = new Blob([JSON.stringify(tab)], {type: 'text/plain'});
    let a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `Tab Guide - ` + tabname + `.txt`;
    a.click();
    bbkGuideShowPush(`Exported: ${tab[0]}`, "good");
}
/////////////////////// ЭКСПОРТ ВКЛАДКИ КОНЕЦ



//////////////////////// ПОКАЗЫВАЕМ СЛОИ
//// Нажатие на вкладку
function bbkGuideTabsClick( el ) { bbkGuideShowLayer( el.innerText ) }

//// Показываем слой
function bbkGuideShowLayer( layer )
{
    let bbkGuideTempLayer = ""; let bbkGuideTempMass = "";
    if( layer == "main" )
    {
        //// Показываем первый слой
        currentNoteIndex = -1;
        bbkGuideTempLayer = JSON.parse(bbkGuideTABS_SD).map(tab => `<div class="bbkGuideTabs">${tab[0]}</div>`).join('')
        INbbkGuideMainPlace.innerHTML = INbbkGuideMainPlaceCONTENT;
        $("#bbkGuideMainPlace_TabsPlace").html( bbkGuideTempLayer ); bbkGuideTempLayer = ""
        bbkGuideInitTabsDragDrop()
        if( bbkGuideGetOneSet("bbkGuidePARAMsmallTabs") == "on" ){ $(".bbkGuideTabs").css("height","70px") }
        $("#bbkGuideAddNewTabButton").bind("click", function(){ bbkGuideShowLayerForAddNewTab() })
        $("#bbkGuideSearchNotesButton").bind("click", function(){ bbkGuideShowLayerForSearch() })
        $("#bbkGuideOpenSettingsButton").bind("click", function(){ bbkGuideShowLayerForSettings() })
        $("#bbkGuideMainPlace_SomeMoreButton").bind("click", function(){ bbkGuideShowLayerForHelp() } )
        // Назначаем нажатия на вкладки
        $(".bbkGuideTabs").bind("click", function(){ bbkGuideTabsClick( this ) })
        bbkGuideStylish()
    }
    else
    {
        //// Показываем вкладку
        INbbkGuideMainPlace.innerHTML = bbkGuideMainPlaceTABCONTENT
        bbkGuideStylish()
        bbkGuideTempMass = JSON.parse(bbkGuideTABS_SD).find(item => item[0] === layer)
        for (let i = 1; i < bbkGuideTempMass.length; i++)
        {
            if( bbkGuideTempMass[i].indexOf("~~~") !== -1 )
            {
                // Есть комментарий в шаблоне
                let coma = ""; let texta = ""; let colo = "";
                texta = bbkGuideStristr( bbkGuideTempMass[i], "~~~", true); coma = bbkGuideStristr( bbkGuideTempMass[i], "~~~\n"); coma = coma.replace("~~~\n","");
                if( coma.indexOf("Text replacement") !== -1 ){ if( bbkGuideGetOneSet("bbkGuidePARAMpikmiTheme") == "on" ) { colo = ` style="background: #EDDAD7;"` } else { colo = ` style="background: #fdeed9;"` } }
                bbkGuideTempLayer += `<div class="bbkGuideNotes"><span class="bbkGuideNotesComment" ` + colo + `>` + coma + `</span><div class="bbkGuideNotesSrc" style="margin-top:30px;">` + texta + `</div>` + bbkGuideNotesACTIONBUTTONSCONTENT + `</div>`
            }
            else
            {
                bbkGuideTempLayer += `<div class="bbkGuideNotes"><div class="bbkGuideNotesSrc">` + bbkGuideTempMass[i] + `</div>` + bbkGuideNotesACTIONBUTTONSCONTENT + `</div>`
            }
        }

        if( bbkGuideTempLayer == "" ){ bbkGuideTempLayer = bbkGuideMainPlaceEMPTYTABLAYER }

        $("#bbkGuideMainPlace_TabName").html(layer + bbkGuideExpTabContent )

        if( window.location.href.indexOf( "chat" ) !== -1 ) { $(".bbkGuideExpTabIcon").css("margin-top","-6px"); }

        $(".bbkGuideExpTabIcon").unbind("click")
        $(".bbkGuideExpTabIcon").bind("click", function(){ bbkGuideExpTab( layer ) })

        $("#bbkGuideMainPlace_PlaceForNotes").html(bbkGuideTempLayer); bbkGuideTempLayer = ""
        $("#bbkGuideMainPlace_PlaceForNotes").css("scroll-behavior","smooth")
        bbkGuideInitSimpleDrag()

        $(".bbkGuideNotesComment").each(function() {
            if ($(this).text().indexOf("Text replacement: ") === -1) { if( bbkGuideGetOneSet("bbkGuidePARAMpikmiTheme") == "on" ) { $(this).css("background","#d9bebb") } else { $(this).css("background","rgb(230,230,230)") } }
        })

        // Нажатие на кнопку Назад
        $("#bbkGuideMainPlace_TabBackButton").bind("click", function(){ bbkGuideShowLayer( "main" ) })
        // Нажатие на кнопку удалить
        $(".bbkGuideDeleteTabButton").bind("click", function(){ bbkGuideShowDeleteLayer( layer ) } )
        // Нажатие ЛКМ на шаблон
        $(".bbkGuideNotes").bind("click", function(){ bbkGuideClickToNotes( this, "lkm" ) } )
        // Нажатие ПКМ на шаблон
        $(".bbkGuideNotes").bind("contextmenu", function(e){ e.preventDefault(); bbkGuideClickToNotes( this, "pkm" ) } )
        // Нажатие колесиком
        $(".bbkGuideNotes").on("mousedown", function(event) { if (event.which === 2 || event.button === 1) { event.preventDefault(); bbkGuideNotesWheelClick( this ); } });
        // Нажатие на Добавить запись
        $(".bbkGuideAddNewPageButton").bind("click", function(){ bbkGuideShowLayerForAddNewPage( layer ) })
        // Нажатие на Переименовать
        $(".bbkGuideRenameTabPageButton").bind("click", function(){ bbkGuideShowLayerForRenameTab( layer ) })
        // Нажатие на кнопку редактирования шаблона
        $(".bbkGuideNotes_ActionButton_EditNoteButton").bind("click", function(e){
            e.stopPropagation();
            bbkGuideShowLayerForEditNote(layer, $(".bbkGuideNotes_ActionButton_EditNoteButton").index(this), $(".bbkGuideNotesSrc").eq($(".bbkGuideNotes_ActionButton_EditNoteButton").index(this)).html() )
        })
        // Нажатие на кнопку удаления
        $(".bbkGuideNotes_ActionButton_DeleteNoteButton").bind("click", function(e){
            e.stopPropagation();
            bbkGuideShowLayerForDeleteNote( layer, $(".bbkGuideNotes_ActionButton_DeleteNoteButton").index(this) )
        })
        // Нажатие на кнопку перемещения
        $(".bbkGuideNotes_ActionButton_MoveNoteButton").bind("click", function(e){
            e.stopPropagation();
            bbkGuideShowLayerForMoveNote( layer, $(".bbkGuideNotes_ActionButton_MoveNoteButton").index(this) )
        })
        // Нажатие на кнопку привязки таска
        $(".bbkGuideNotes_ActionButton_TaskButton").bind("click", function(e){
            e.stopPropagation();
            bbkGuideLinkToTask( $(this).parent().parent().find(".bbkGuideNotesSrc").text() )
        })
    }

    if( bbkGuideGetOneSet("bbkGuidePARAMpikmiTheme") == "on" )
    {
        $('.bbkGuide_TopMenu button').css('background', 'rgba(255,255,255,0.5)');
        $('.bbkGuideTabs').css('background', 'rgba(255,255,255,0.5)');
        $('.bbkGuide_TopMenu button').off('mouseenter mouseleave').hover( function() { $(this).css({ 'background': '#d9bebb', 'color': 'white' }); }, function() { $(this).css({ 'background': 'rgba(255,255,255,0.5)', 'color': '' }); } );
        $('.bbkGuideTabs').off('mouseenter mouseleave').hover( function() { $(this).css({ 'color': 'white', 'background': '#d9bebb' }); }, function() { $(this).css({ 'color': '', 'background': 'rgba(255,255,255,0.5)' }); } );
    }
}

setTimeout( () => { bbkGuideShowLayer( "main" ); }, 10 )
//////////////////////// ПОКАЗЫВАЕМ СЛОИ КОНЕЦ






//////////////////////// ПОКАЗЫВАЕМ СЛОЙ ПОМОЩИ
//// Отправка письма со статистикой
function bbkGuideShowStat()
{
    let total = JSON.parse(bbkGuideTABS_SD||"[]").reduce((sum, tab) => sum + Math.max(0, tab.length - 1), 0);
    let temp = "Number of notes: " + total + ", number of clicks: " + bbkGuideCLICKSCOUNT
    bbkGuideShowPush(temp, "norm");
}

//// Показываем сам слой
function bbkGuideShowLayerForHelp()
{
    INbbkGuideMainPlace.innerHTML = bbkGuideMainPlaceHELPLAYER; bbkGuideStylish()
    $("#bbkGuideMainPlace_TabBackButton").bind("click", function(){ bbkGuideShowLayer( "main" ) } )
    $("#bbkGuideLinkForOldData").bind("click", function(){ bbkGuideOldDataToNew() } )
    $("#bbkGuideMailLink").bind("click", function(){ bbkGuideShowStat() } )
    $("#bbkGuideClearMemLink").bind("click", function(){ bbkGuideClearMem() } )
}
//////////////////////// ПОКАЗЫВАЕМ СЛОЙ ПОМОЩИ КОНЕЦ





//////////////////////// ИМПОРТ ВКЛАДКИ
function bbkGuideImportTab()
{
    let input = document.createElement('input'); input.type = 'file'; input.accept = '.txt';

    input.onchange = function(e)
    {
        let file = e.target.files[0]; if (!file) return;
        let reader = new FileReader();

        reader.onload = function(event) {
            try {
                let fileContent = event.target.result;
                let importedTab = JSON.parse(fileContent);
                if (!Array.isArray(importedTab) || importedTab.length === 0 || typeof importedTab[0] !== 'string') { throw new Error("Invalid data format"); }
                let tabName = importedTab[0];
                let notesCount = importedTab.length - 1;
                let tabsArray = JSON.parse(bbkGuide_getLS("bbkGuideTABS_SD") || "[]");
                let existingIndex = -1;
                for (let i = 0; i < tabsArray.length; i++) { if (tabsArray[i] && tabsArray[i][0] && tabsArray[i][0].toLowerCase() === tabName.toLowerCase()) { existingIndex = i; break; }
                }

                if (existingIndex !== -1) { if (!confirm(`The tab "${tabName}" already exists. Replace it?`)) { return; }
                    tabsArray[existingIndex] = importedTab;
                } else { tabsArray.push(importedTab); }

                bbkGuide_writeLS("bbkGuideTABS_SD", JSON.stringify(tabsArray));
                bbkGuideTABS_SD = bbkGuide_getLS("bbkGuideTABS_SD");
                bbkGuideShowPush(`Tab "${tabName}" imported, notes: ${notesCount}`, "good");

                if (typeof bbkGuideShowLayer === 'function') { bbkGuideShowLayer(tabName); }

            } catch (error) {
                console.error("Import error:", error);
                bbkGuideShowPush(`Import error: ${error.message}`, "bad");
            }
        };

        reader.onerror = function() {
            bbkGuideShowPush("File read error", "bad");
        };

        reader.readAsText(file);
    };

    input.click();
}
//////////////////////// ИМПОРТ ВКЛАДКИ КОНЕЦ




//////////////////////// ПОКАЗЫВАЕМ НАСТРОЙКИ
//// Показываем сам слой
function bbkGuideShowLayerForSettings()
{
    INbbkGuideMainPlace.innerHTML = bbkGuideMainPlaceSETTINGSLAYER
    bbkGuideStylish()
    $("#bbkGuideMainPlace_TabBackButton").bind("click", function(){ bbkGuideShowLayer( "main" ) } )
    $("#bbkGuideMainPlace_ExportButton").bind("click", function(){ bbkGuideExportAll() } )
    $("#bbkGuideMainPlace_ImportButton").bind("click", function(){ bbkGuideImportAll() } )
    $(".bbkGuide_SettingsPlace_Block").bind("click", function(){ bbkGuideChangeOneSet( $(this).attr("param") ); bbkGuideStylish() } )
    $("#bbkGuideMainPlace_ImportTabButton").bind("click", function(){ bbkGuideImportTab() })
    for( let i = 0; i < bbkGuideSettings.length - 1; i = i + 2 )
    {
        if( bbkGuideSettings[i+1] == "on" )
        {
            $(".bbkGuide_SettingsPlace_Block[param=" + bbkGuideSettings[i] + "]").find(".bbkGuide_SettingsPlace_Block_Tumbler").css({"background":"black", "color":"white"});
            $(".bbkGuide_SettingsPlace_Block[param=" + bbkGuideSettings[i] + "]").find(".bbkGuide_SettingsPlace_Block_Tumbler").text("On")
        }
    }
}
//////////////////////// ПОКАЗЫВАЕМ НАСТРОЙКИ КОНЕЦ





//////////////////////// ПЕРЕМЕЩЕНИЕ ЗАПИСИ МЕЖДУ ВКЛАДКАМИ
//// Показываем слой для перещения
function bbkGuideShowLayerForMoveNote( tabname, nid )
{
    INbbkGuideMainPlace.innerHTML = bbkGuideMainPlaceMOVENOTELAYER
    bbkGuideStylish()
    $(".bbkGuideMainPlace_Title").html("Moving from tab " + tabname )
    $("#bbkGuideMainPlace_TabBackButton").bind("click", function(){ bbkGuideShowLayer( tabname ) } )
    // Получаем все вкладки
    let tabsArray = JSON.parse(bbkGuide_getLS("bbkGuideTABS_SD"));
    let html = ''; html += '<option value="">Select a tab</option>';
    tabsArray.forEach(tab => { if (tab && tab[0]) { let tabName = tab[0]; if ( tabName !== tabname ) { html += `<option value="${tabName}">${tabName}</option>`; } } });
    $(".bbkGuideTabsDropdown").html( html )
    $("#bbkGuide_MoveNoteButton").bind("click", function(){ bbkGuideMoveNote( tabname, nid, $(".bbkGuideTabsDropdown").val() ) } )
}
//// Перемещаем запись
function bbkGuideMoveNote(tabname, nid, newtab)
{
    if( newtab == "" ){ bbkGuideShowPush(`Please select a tab 🤨`, "bad"); return }
    let tabsArray = JSON.parse(bbkGuide_getLS("bbkGuideTABS_SD") ); let sourceTabIndex = -1; let targetTabIndex = -1; let noteContent = "";
    for (let i = 0; i < tabsArray.length; i++) {
        if (tabsArray[i] && tabsArray[i][0]) {
            let tabName = tabsArray[i][0];

            if (tabName.toLowerCase() === tabname.toLowerCase()) {
                sourceTabIndex = i;
                const noteIndex = nid + 1;
                noteContent = tabsArray[i][noteIndex];
            }
            if (tabName.toLowerCase() === newtab.toLowerCase()) { targetTabIndex = i; }
        }
    }
    let noteIndex = nid + 1; tabsArray[sourceTabIndex].splice(noteIndex, 1); tabsArray[targetTabIndex].push(noteContent);
    bbkGuide_writeLS("bbkGuideTABS_SD", JSON.stringify(tabsArray));
    bbkGuideTABS_SD = bbkGuide_getLS("bbkGuideTABS_SD");
    bbkGuideShowPush(`Entry moved from "${tabname}" to "${newtab}"`, "good");
    bbkGuideShowLayer( tabname )
    return true;
}
//////////////////////// ПЕРЕМЕЩЕНИЕ ЗАПИСИ МЕЖДУ ВКЛАДКАМИ КОНЕЦ






//////////////////////// ПОИСК ПО ЗАПИСЯМ
//// Сам поиск по записям
function bbkGuideSearchFromNotes(hash)
{
    if( hash.length < 3 ) { $('#bbkGuide_SearchedNotesPlace').html(""); $("#bbkGuide_SearchResultsCounter").text( 0 ); return }
    let html = ""; let search = hash.toLowerCase(); $('#bbkGuide_SearchedNotesPlace').html("");

    let tabsArray;
    try { tabsArray = JSON.parse(bbkGuideTABS_SD ) } catch (e) { tabsArray = []; }
    if ( typeof tabsArray === 'string' ) { try { tabsArray = JSON.parse(tabsArray); } catch (e) { tabsArray = []; } }

    tabsArray.forEach(tab => {
        for ( let i = 1; i < tab.length; i++ )
        {
            let note = tab[i];
            if ( note && typeof note === 'string' )
            {
                if ( note.toLowerCase().includes(search) )
                {
                    // Что-то нашли
                    note = note.replace( search, `<span class="bbkGuideSearchSpan">` + search + `</span>`)
                    if( note.indexOf("~~~") !== -1 )
                    {
                        // Есть комментарий
                        let coma = ""; let texta = "";
                        texta = bbkGuideStristr( note, "~~~", true)
                        coma = bbkGuideStristr( note, "~~~\n"); coma = coma.replace("~~~\n","");
                        html += `<div class="bbkGuideSearchItem" p1="` + tab[0] + `" p2="` + i + `"><span class="bbkGuideNotesComment">` + coma + `</span><div class="bbkGuideNotesSrc" style="margin-top:30px;">` + texta + `</div>` + bbkGuideDopSearchContent + `</div>`
                    }
                    else
                    {
                        html += `<div class="bbkGuideSearchItem" p1="` + tab[0] + `" p2="` + i + `"><div class="bbkGuideNotesSrc">` + note + `</div>` + bbkGuideDopSearchContent + `</div>`
                    }
                }
            }
        }
    })

    if( html )
    {
        $('#bbkGuide_SearchedNotesPlace').html(html);

        if( bbkGuideGetOneSet("bbkGuidePARAMpikmiTheme") == "on" ) { $(".bbkGuideNotesComment").css("background","#d9bebb") }

        $("#bbkGuide_SearchResultsCounter").text( $(".bbkGuideSearchItem").length )
        if( $(".bbkGuideSearchItem").length == 1 ){ $('#bbkGuide_SearchedNotesPlace').html( $('#bbkGuide_SearchedNotesPlace').html() + bbkGuideMainPlaceSEARCHE1ITEMLAYER ) }
        $(".bbkGuideSearchItem").on("mousedown", function(event) { if (event.which === 2 || event.button === 1) { event.preventDefault(); bbkGuideNotesWheelClick( this ); bbkGuideShowLayer( "main" ) } });
        $(".bbkGuideSearchItem").bind("click", function(){ bbkGuideClickToNotes( this, "lkm" ); bbkGuideShowLayer( "main" ) } )
        $(".bbkGuideSearchItem").bind("contextmenu", function(e){ e.preventDefault(); bbkGuideClickToNotes( this, "pkm" ); bbkGuideShowLayer( "main" ) } )
        $(".bbkGuideGoToPostFromSearchButton").bind("click", function(e){ e.stopPropagation(); bbkGuideOpenNeedTab( $(this).parent().attr("p1"), $(this).parent().attr("p2") ) })
    }
    else
    { $('#bbkGuide_SearchedNotesPlace').html( bbkGuideMainPlaceSEARCHEMPTYLAYER ); $("#bbkGuide_SearchResultsCounter").text( 0 ) }
}

//// Подгрузка сохраненных поисков
function bbkGuideSavedSearchesMake()
{
    let bbkGuideSavedSearchesTempMass = bbkGuideSavedSearches.split(";"); let temp = "";
    for( let i = 0; i < bbkGuideSavedSearchesTempMass.length - 1; i ++ ) { temp += '<button>' + bbkGuideSavedSearchesTempMass[i] + '</button>' }
    $("#bbkGuide_SavedSearchesPlace").html(temp)
    $("#bbkGuide_SavedSearchesPlace button").attr("title","LMB - insert the request\rRMB - delete the request")
    // Назначаем нажатия ЛКМ на сохраненные поиски
    $("#bbkGuide_SavedSearchesPlace button").bind("click", function(){ $("#bbkGuide_SearchNotesField").val(this.innerText); bbkGuideSearchFromNotes( $("#bbkGuide_SearchNotesField").val() ) })
    // Назначаем нажатия ПКМ на сохраненные поиски
    $("#bbkGuide_SavedSearchesPlace button").bind("contextmenu", function(e) {
        e.preventDefault(); bbkGuideSavedSearches = bbkGuideSavedSearches.replace( this.innerText + ";", "")
        $(this).remove(); bbkGuide_writeLS("bbkGuideSavedSearches_SD", bbkGuideSavedSearches)
        bbkGuideShowPush("Deleted the saved search","norm")
        if( bbkGuideSavedSearches == "" ){ $("#bbkGuide_SavedSearchesPlace").css("display","none") }
    })
    bbkGuideSavedSearchesTempMass = ""
}

//// Показываем слой для поиска по записям
function bbkGuideShowLayerForSearch()
{
    INbbkGuideMainPlace.innerHTML = bbkGuideMainPlaceSEARCHLAYER
    if( bbkGuideSavedSearches !== "" )
    {
        // Есть сохраненные поиски
        bbkGuideSavedSearchesMake()
    }
    else
    {
        // Нет сохраненных поисков
        $("#bbkGuide_SavedSearchesPlace").css("display","none")
    }

    $("#bbkGuide_SearchSaveButton").bind("click", function(){
        // Saving the search query
        let bbkGuideSavedSearchesTempMass = bbkGuideSavedSearches.split(";");
        if( bbkGuideSavedSearchesTempMass.length >= 11 ){ bbkGuideShowPush("You already have too many saved queries ..", "bad"); return }
        let temp1 = $("#bbkGuide_SearchNotesField").val().trim()
        if( temp1 == "" ){ bbkGuideShowPush("An empty query can't be saved", "bad"); return }
        if( temp1.length < 3 ){ bbkGuideShowPush("Your query is too short", "bad"); return }
        if( bbkGuideSavedSearches.indexOf( temp1 + ";" ) !== -1 ){ bbkGuideShowPush("You've already saved this query", "bad"); return }
        if( temp1.indexOf(";") !== -1 ){ bbkGuideShowPush("A query can't be saved with the «;» character", "bad"); return }
        if( temp1.length > 30 ){ bbkGuideShowPush("Your query is too long, up to 30 characters, please", "bad"); return }
        bbkGuideSavedSearches = bbkGuideSavedSearches + temp1 + ";"; bbkGuide_writeLS("bbkGuideSavedSearches_SD", bbkGuideSavedSearches)
        bbkGuideSavedSearchesMake(); bbkGuideShowPush("Your query has been saved", "good")
        if( bbkGuideSavedSearches == temp1 + ";" ){ $("#bbkGuide_SavedSearchesPlace").css("display","block") }
    })


    bbkGuideStylish()
    $("#bbkGuideMainPlace_TabBackButton").bind("click", function(){ bbkGuideShowLayer( "main" ) } )
    $("#bbkGuideMainPlace_ShowACButton").bind("click", function(){ bbkGuideSearchFromNotes("Text replacement:"); $("#bbkGuide_SearchNotesField").val("Text replacement:") } )
    $("#bbkGuideMainPlace_ClearSearchButton").bind("click", function(){ $("#bbkGuide_SearchNotesField").val(""); $("#bbkGuide_SearchNotesField").focus() } )
    $("#bbkGuide_SearchNotesField").focus()
    // Отслеживаем поле ввода поискового запроса
    document.getElementById('bbkGuide_SearchNotesField').addEventListener('input', function(e) { bbkGuideSearchFromNotes( e.target.value ) })
}

//////////////////////// ПОИСК ПО ЗАПИСЯМ КОНЕЦ






//////////////////////// УДАЛЕНИЕ ЗАПИСИ
//// Показываем слой для удаления записи
function bbkGuideShowLayerForDeleteNote( tabname, nid )
{
    INbbkGuideMainPlace.innerHTML = bbkGuideMainPlaceDELETENOTELAYER
    bbkGuideStylish()
    $("#bbkGuideMainPlace_TabBackButton").bind("click", function(){ bbkGuideShowLayer( tabname ) } )
    $("#bbkGuide_DeleteNoteTabButton").bind("click", function(){ bbkGuideDeleteNote( tabname, nid ) } )
}
//// Удаляем запись
function bbkGuideDeleteNote(tabname, nid)
{
    let tabsArray = JSON.parse(bbkGuide_getLS("bbkGuideTABS_SD"));
    let tabFound = false;
    let noteIndex = nid + 1;
    let deletedContent = "";
    for (let i = 0; i < tabsArray.length; i++) {
        if (tabsArray[i] && tabsArray[i][0]) {
            if (tabsArray[i][0].toLowerCase() === tabname.toLowerCase()) {
                tabFound = true;
                deletedContent = tabsArray[i][noteIndex];
                tabsArray[i].splice(noteIndex, 1);
                break;
            }
        }
    }

    bbkGuide_writeLS("bbkGuideTABS_SD", JSON.stringify(tabsArray));
    bbkGuideTABS_SD = bbkGuide_getLS("bbkGuideTABS_SD");
    bbkGuideShowPush("Entry deleted successfully!", "good");
    bbkGuideShowLayer(tabname);
    bbkGuideRefreshAC()
    return true;
}
//////////////////////// УДАЛЕНИЕ ЗАПИСИ КОНЕЦ





//////////////////////// ДОБАВЛЕНИЕ КОММЕНТАРИЯ
function bbkGuideAddCommentToNote( el )
{
    let temp = $(el).val()
    if( temp.indexOf("~~~") == -1 )
    {
        // Adding a comment
        $(el).val( temp + "\n~~~\nAnything you write after this line will not be copied when the template is clicked" )
        bbkGuideSelectTextByContent($(el).attr("id"), "Anything you write after this line will not be copied when the template is clicked")
    }
    else
    {
        // Comment already exists
        bbkGuideShowPush("This template already has a comment", "bad");
    }
}
//////////////////////// ДОБАВЛЕНИЕ КОММЕНТАРИЯ КОНЕЦ



//////////////////////// РЕДАКТИРОВАНИЕ ШАБЛОНА
//// Показываем слой редактирования шаблона
function bbkGuideShowLayerForEditNote( tabname, nid, oldSrc )
{
    if( $(".bbkGuideNotes").eq(nid).find(".bbkGuideNotesComment").length ) { oldSrc += "~~~\n" + $(".bbkGuideNotes").eq(nid).find(".bbkGuideNotesComment").html() }
    INbbkGuideMainPlace.innerHTML = bbkGuideMainPlaceEDITNOTELAYER
    bbkGuideStylish()
    $("#bbkGuide_EditNoteField").html( oldSrc )
    $("#bbkGuide_EditNoteField").focus(); setTimeout(function() { let temp = $("#bbkGuide_EditNoteField")[0]; temp.setSelectionRange(temp.value.length, temp.value.length); }, 0);
    $("#bbkGuideMainPlace_AddCommButton").bind("click", function(){ bbkGuideAddCommentToNote( $("#bbkGuide_EditNoteField") ) } )
    $("#bbkGuideMainPlace_AddAutoCorrect").bind("click", function(){ bbkGuideAddAutoCorrectToNote( $("#bbkGuide_EditNoteField") ) } )
    $("#bbkGuideMainPlace_TabBackButton").bind("click", function(){ bbkGuideShowLayer( tabname ) } )
    $("#bbkGuideMainPlace_AddHelloButton").bind("click", function(){ bbkGuideAddHelloToNote() } )
    $("#bbkGuide_SaveEditNoteButton").bind("click", function(){ bbkGuideEditNote( tabname, nid ) } )
}
//// Добавляем тег для автозамены
function bbkGuideAddAutoCorrectToNote( el )
{
    let temp = $(el).val()
    if( temp.indexOf("~~~") == -1 )
    {
        // Adding the AC tag
        $(el).val( temp + "\n~~~\nText replacement: your note will be replaced with this word" )
        bbkGuideSelectTextByContent($(el).attr("id"), "your note will be replaced with this word")
    }
    else
    {
        // AC tag already exists
        temp = bbkGuideStristr( temp, "~~~", true )
        $(el).val( temp.trim() + "\n~~~\nText replacement: your note will be replaced with this word" )
        bbkGuideSelectTextByContent($(el).attr("id"), "your note will be replaced with this word")
    }
}

//// Редактирование шаблона
function bbkGuideEditNote(tabname, nid)
{
    let newCont = $("#bbkGuide_EditNoteField").val()
    if (typeof newCont === 'undefined' || newCont == "" ) { bbkGuideShowPush("You didn't specify the new content 🤨", "bad"); return false; }
    let tabsArray = JSON.parse(bbkGuide_getLS("bbkGuideTABS_SD"));
    let tabFound = false;
    let tabOriginalName = "";
    let noteIndex = nid + 1;
    for (let i = 0; i < tabsArray.length; i++) {
        if (tabsArray[i] && tabsArray[i][0]) {
            if (tabsArray[i][0].toLowerCase() === tabname.toLowerCase()) {
                tabFound = true;
                tabOriginalName = tabsArray[i][0];
                tabsArray[i][noteIndex] = newCont;
                break;
            }
        }
    }

    bbkGuide_writeLS("bbkGuideTABS_SD", JSON.stringify(tabsArray));
    bbkGuideTABS_SD = bbkGuide_getLS("bbkGuideTABS_SD");
    bbkGuideShowPush("Template edited successfully!", "good");
    bbkGuideShowLayer(tabname);
    bbkGuideRefreshAC()
    return true;
}
//////////////////////// РЕДАКТИРОВАНИЕ ШАБЛОНА КОНЕЦ



//////////////////////// ПЕРЕИМЕНОВАНИЕ ВКЛАДКИ
//// Показываем слой для переименования вкладки
function bbkGuideShowLayerForRenameTab( tabname )
{
    INbbkGuideMainPlace.innerHTML = bbkGuideMainPlaceRENAMEPAGELAYER
    bbkGuideStylish()
    $("#bbkGuideMainPlace_TabBackButton").bind("click", function(){ bbkGuideShowLayer( tabname ) } )
    $(".bbkGuideMainPlace_Title").text("Rename the tab " + tabname )
    $("#bbkGuide_RenamePageButton").bind("click", function(){ bbkGuideRenameTab( tabname ) } )
    $("#bbkGuide_RenameTabNameField").val( tabname )
    $("#bbkGuide_RenameTabNameField").focus()
    // Отслеживаем поле ввода нового имени вкладки
    document.getElementById('bbkGuide_RenameTabNameField').addEventListener('input', function(e) {
        if(e.target.value.length > 0) { $("#bbkGuide_RenamePageButton").css({"opacity":"1", "pointer-events":"auto"}) }
        else { $("#bbkGuide_RenamePageButton").css({"opacity":"0.15", "pointer-events":"none"}) }
    })
}
//// Переименовываем вкладку
function bbkGuideRenameTab( oldTabName )
{
    let newTabName = $("#bbkGuide_RenameTabNameField").val().trim();
    if( newTabName == "" ){ bbkGuideShowPush("This field cannot be left empty", "bad"); return; }
    if (newTabName.toLowerCase() === "main") { bbkGuideShowPush("You can't use this name, apologize", "bad"); return; }
    if (newTabName.toLowerCase() === oldTabName.toLowerCase()) { bbkGuideShowPush("The new name must differ from the old one!", "bad"); return; }
    let tabsArray = JSON.parse(bbkGuide_getLS("bbkGuideTABS_SD"));
    let oldTabIndex = -1;
    let oldTabOriginalName = "";
    for (let i = 0; i < tabsArray.length; i++) {
        if (tabsArray[i] && tabsArray[i][0]) {
            if (tabsArray[i][0].toLowerCase() === oldTabName.toLowerCase()) {
                oldTabIndex = i;
                oldTabOriginalName = tabsArray[i][0];
            }
            if (tabsArray[i][0].toLowerCase() === newTabName.toLowerCase()) {
                bbkGuideShowPush("A tab named «" + newTabName + "» already exists!", "bad");
                return false;
            }
        }
    }
    tabsArray[oldTabIndex][0] = newTabName;
    bbkGuide_writeLS("bbkGuideTABS_SD", JSON.stringify(tabsArray));
    bbkGuideTABS_SD = bbkGuide_getLS("bbkGuideTABS_SD");
    bbkGuideShowPush("Tab «" + oldTabOriginalName + "» renamed to «" + newTabName + "»", "good");
    bbkGuideShowLayer( newTabName )
    return true;
}
//////////////////////// ПЕРЕИМЕНОВАНИЕ ВКЛАДКИ КОНЕЦ






//////////////////////// ДОБАВЛЕНИЕ НОВОГО ШАБЛОНА
//// Добавляем новую запись
function bbkGuideAddNewLayer( tabname )
{
    let newPageText = $("#bbkGuide_AddNewPageField").val().trim();
    if( newPageText == "" ) { bbkGuideShowPush("This field cannot be empty", "bad"); return }
    let tabsArray = JSON.parse( bbkGuide_getLS("bbkGuideTABS_SD") );
    let tabFound = false;
    for (let i = 0; i < tabsArray.length; i++) {
    if (tabsArray[i] && tabsArray[i][0]) { if (tabsArray[i][0].toLowerCase() === tabname.toLowerCase()) {
        if( bbkGuideGetOneSet("bbkGuidePARAMaddingPoint") == "off" ) { tabsArray[i].splice(1, 0, newPageText); } else { tabsArray[i].push(newPageText); }
        tabFound = true; break; } } }
    try {
        bbkGuide_writeLS("bbkGuideTABS_SD", JSON.stringify(tabsArray));
        bbkGuideTABS_SD = bbkGuide_getLS("bbkGuideTABS_SD");
        $("#bbkGuide_AddNewPageField").val("");
        bbkGuideShowPush("Entry successfully added to the tab " + tabname, "good");
        if( bbkGuideGetOneSet("bbkGuidePARAMautoExport") == "on" ){ bbkGuideExportAll() }
        bbkGuideRefreshAC()
        bbkGuideShowLayer( tabname )
    } catch (e) {}
}

//// Показываем слой добавления
function bbkGuideShowLayerForAddNewPage( tabname )
{
    INbbkGuideMainPlace.innerHTML = bbkGuideMainPlaceADDNEWPAGELAYER
    bbkGuideStylish()
    $(".bbkGuideMainPlace_Title").text("Adding a note to " + tabname )
    $("#bbkGuideMainPlace_TabBackButton").bind("click", function(){ bbkGuideShowLayer( tabname ) } )
    $("#bbkGuideMainPlace_AddAutoCorrect").bind("click", function(){ bbkGuideAddAutoCorrectToNote( $("#bbkGuide_AddNewPageField") ) } )
    $("#bbkGuide_AddNewPageButton").bind("click", function(){ bbkGuideAddNewLayer( tabname ) } )
    $("#bbkGuide_AddNewPageField").focus()
    $("#bbkGuideMainPlace_AddCommButton").bind("click", function(){ bbkGuideAddCommentToNote( $("#bbkGuide_AddNewPageField") ) } )
    // Отслеживаем поле ввода новой записи
    document.getElementById('bbkGuide_AddNewPageField').addEventListener('input', function(e) {
        if(e.target.value.length > 0) { $("#bbkGuide_AddNewPageButton").css({"opacity":"1", "pointer-events":"auto"}) }
        else { $("#bbkGuide_AddNewPageButton").css({"opacity":"0.15", "pointer-events":"none"}) }
    })
}
//////////////////////// ДОБАВЛЕНИЕ НОВОГО ШАБЛОНА КОНЕЦ






//////////////////////// НАЖАТИЕ НА ШАБЛОН
//// Обработка текста записи перед использованием
function bbkGuideChectTextNoteBeforeAction( temp, mode )
{
    bbkGuideCountOneClick()
    if( temp.indexOf("</span>") !== -1 ) { temp = temp.replace('<span class="bbkGuideSearchSpan">',''); temp = temp.replace('</span>',''); }
    if( temp.indexOf("\n~~~") !== -1 ){ temp = bbkGuideStristr( temp, "\n~~~", true ) }
}

//// Нажатие колесиком на шаблон
function bbkGuideNotesWheelClick( note )
{
    let temp = ""
    if( $(note).find(".bbkGuideNotesSrc").length ) { temp = $(note).find(".bbkGuideNotesSrc").html() } else { temp = $(note).html() }
    if( temp.indexOf("</span>") !== -1 ) { temp = temp.replace('<span class="bbkGuideSearchSpan">',''); temp = temp.replace('</span>',''); }
    temp = bbkGuideChectTextNoteBeforeAction( temp )
    navigator.clipboard.writeText( temp )
    bbkGuideShowPush("Template text copied successfully", "good");
    if( bbkGuideGetOneSet("bbkGuidePARAMcloseWindowAfterClick") == "on" ) { bbkGuideShowMainBlock() }
    if( bbkGuideGetOneSet( "bbkGuidePARAMbackToMain" ) == "on" ){ bbkGuideShowLayer("main") }
}

//// Нажатие на шаблон
function bbkGuideClickToNotes( note, mode )
{
    let temp = ""

    // Получаем сам текст записи
    if( $(note).find(".bbkGuideNotesSrc").length ) { temp = $(note).find(".bbkGuideNotesSrc").html() } else { temp = $(note).html() }

    // Проверяем на ссылки
    if( bbkGuideGetOneSet("bbkGuidePARAMlinkOpen") == "on" )
    {
        let urlRegex = /https?:\/\/(?:www\.)?[a-zA-Z0-9-]+\.[a-zA-Z]{2,}(?:\/[^\s]*)?/g; let links = temp.match(/https?:\/\/\S+/g) || "";
        if( links !== "" ) { window.open(links[ links.length - 1 ]); return }
    }

    if( bbkGuideGetOneSet( "bbkGuidePARAMbackToMain" ) == "on" ){ bbkGuideShowLayer("main") }
    navigator.clipboard.writeText( temp )
    bbkGuideShowPush("Template text copied successfully", "good");
    if( bbkGuideGetOneSet("bbkGuidePARAMcloseWindowAfterClick") == "on" ) { bbkGuideShowMainBlock() }
    

}
//////////////////////// НАЖАТИЕ НА ШАБЛОН КОНЕЦ






//////////////////////// УДАЛЕНИЕ ВКЛАДКИ
//// Показываем слой удаления вкладки
function bbkGuideShowDeleteLayer( tabname )
{
    INbbkGuideMainPlace.innerHTML = bbkGuideMainPlaceDELETETABLAYER
    bbkGuideStylish()
    $(".bbkGuideMainPlace_Title").text("Deleting a tab " + tabname )
    $("#bbkGuideMainPlace_TabBackButton").bind("click", function(){ bbkGuideShowLayer( tabname ) } )
    $("#bbkGuide_DeleteTabButton").bind("click", function(){ bbkGuideDeleteTab( tabname ) } )
}

//// Удаление вкладки
function bbkGuideDeleteTab(tabNameToDelete)
{
    let tabsArray = JSON.parse(bbkGuide_getLS("bbkGuideTABS_SD") || "[]");
    let tabIndex = -1;
    for (let i = 0; i < tabsArray.length; i++)
    {
        if (tabsArray[i] && tabsArray[i][0]) { if (tabsArray[i][0].toLowerCase() === tabNameToDelete.toLowerCase()) { tabIndex = i; break; } }
    }

    tabsArray.splice(tabIndex, 1);
    bbkGuide_writeLS("bbkGuideTABS_SD", JSON.stringify(tabsArray));
    bbkGuideTABS_SD = bbkGuide_getLS("bbkGuideTABS_SD");
    bbkGuideShowPush("Tab " + tabNameToDelete + " deleted successfully", "good");
    bbkGuideShowLayer("main");
    return true;
}
//////////////////////// УДАЛЕНИЕ ВКЛАДКИ КОНЕЦ






//////////////////////// ПОКАЗ УВЕДОМЛЕНИЯ С ПЛАВНОЙ АНИМАЦИЕЙ
let notificationTimeout;
function bbkGuideShowPush(cont, mode)
{
    if( bbkGuideGetOneSet("bbkGuidePARAMshowPush") == "off" && mode !== "bad"){ return }
    let colors = { "good": "#29AB87", "bad": "#f33341", "norm": "#003153" };
    mode = colors[mode] || mode;
    let $pushDiv = $("#bbkGuidePushDiv");
    clearTimeout(notificationTimeout);
    $pushDiv.css({ "background": mode, "opacity": "0", "transform": "translateY(20px) scale(0.95)", "display": "block" }).text(cont);
    setTimeout(() => { $pushDiv.css({ "opacity": "1", "transform": "translateY(0) scale(1)", "transition": "all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)" }); }, 10);
    notificationTimeout = setTimeout(() => { $pushDiv.css({ "opacity": "0", "transform": "translateY(20px) scale(0.95)", "transition": "all 0.5s cubic-bezier(0.5, -0.5, 0.5, 1.5)" });
        setTimeout(() => { $pushDiv.css("display", "none"); }, 500);
    }, 3600);
}
//////////////////////// ПОКАЗ УВЕДОМЛЕНИЯ КОНЕЦ






//////////////////////// СОЗДАНИЕ НОВОЙ ВКЛАДКИ
//// Создание новой вкладки
function bbkGuideCreateNewTab()
{
    let temp = $("#bbkGuide_NewTabNameField").val().trim();
    if( temp == "" ){ bbkGuideShowPush("This field must not be empty", "bad"); return; }
    if( temp.length >= 30 ){ bbkGuideShowPush("The name is too long", "bad"); return; }
    let tabsArray = JSON.parse(bbkGuide_getLS("bbkGuideTABS_SD"));
    let nameExists = false;
    for (let i = 0; i < tabsArray.length; i++) { if (tabsArray[i] && tabsArray[i][0]) { if (tabsArray[i][0].toLowerCase() === temp.toLowerCase()) { nameExists = true; break; } } }
    if (nameExists) { bbkGuideShowPush("A tab with this name already exists!", "bad"); return; }
    if (temp.toLowerCase() === "main") { bbkGuideShowPush("Apologize, but this name can't be used", "bad"); return; }

    tabsArray.push([temp.trim(), 'This is your first note in this tab. You can delete or edit it']);
    bbkGuide_writeLS("bbkGuideTABS_SD", JSON.stringify(tabsArray));
    bbkGuideTABS_SD = bbkGuide_getLS( "bbkGuideTABS_SD" )
    bbkGuideShowPush( "You have successfully added a new tab", "good" )
    bbkGuideShowLayer( "main" )
}

//// Показываем слой создания новой вкладки
function bbkGuideShowLayerForAddNewTab()
{
    INbbkGuideMainPlace.innerHTML = bbkGuideMainPlaceNEWTABLAYER;
    bbkGuideStylish()
    $("#bbkGuideMainPlace_TabBackButton").bind("click", function(){ bbkGuideShowLayer( "main" ) } )
    $("#bbkGuide_NewTabNameField").focus()
    // Отслеживаем поле для ввода название новой вкладки
    document.getElementById('bbkGuide_NewTabNameField').addEventListener('input', function(e) {
        if(e.target.value.length > 0) { $("#bbkGuide_NewTabCreateButton").css({"opacity":"1", "pointer-events":"auto"}) }
        else { $("#bbkGuide_NewTabCreateButton").css({"opacity":"0.15", "pointer-events":"none"}) }
    })

    $("#bbkGuide_NewTabCreateButton").bind("click", function(){ bbkGuideCreateNewTab() })
}
//////////////////////// РАЗДЕЛ ДЛЯ СОЗДАНИЯ НОВОЙ ВКЛАДКИ КОНЕЦ





//////////////////// ПЕРЕТАСКИВАНИЕ ЗАПИСЕЙ
function bbkGuideInitSimpleDrag() {

$('.bbkGuideNotes').attr('draggable', true)
        .on('dragstart', function(e) {
        e.stopPropagation();
            e.originalEvent.dataTransfer.setData('text', $(this).index());
            $(this).addClass('dragging');
        })
        .on('dragend', function() {
            $(this).removeClass('dragging');
        });

    $('#bbkGuideMainPlace_PlaceForNotes')
        .on('dragover', function(e) {
            e.preventDefault();
            e.originalEvent.dataTransfer.dropEffect = 'move';

            const dragging = $('.bbkGuideNotes.dragging');
            const afterElement = getDragAfterElement(this, e.originalEvent.clientY);

            if (afterElement == null) {
                $(this).append(dragging);
            } else {
                $(afterElement).before(dragging);
            }
        })
        .on('drop', function(e) {
            e.preventDefault();
            // После перетаскивания обновляем данные
            let tabname = bbkGuideStristr( $("#bbkGuideMainPlace_TabName").html(), "<div c", true );
            if (tabname) bbkGuideSaveNotesOrder(tabname);
        });

    function getDragAfterElement(container, y) {
        const draggableElements = $('.bbkGuideNotes:not(.dragging)', container).toArray();

        return draggableElements.reduce((closest, child) => {
            const box = child.getBoundingClientRect();
            const offset = y - box.top - box.height / 2;

            if (offset < 0 && offset > closest.offset) {
                return { offset: offset, element: child };
            } else {
                return closest;
            }
        }, { offset: Number.NEGATIVE_INFINITY }).element;
    }
}

function bbkGuideSaveNotesOrder(tabname)
{
    let newOrder = $('.bbkGuideNotesSrc').map(function() {
        let note = $(this).text();
        let comment = $(this).siblings('.bbkGuideNotesComment').text();
        return comment ? note + '~~~\n' + comment : note;
    }).get();

    let tabsArray = JSON.parse(bbkGuide_getLS("bbkGuideTABS_SD") || "[]");

    tabsArray.forEach((tab, i) => {
        if (tab && tab[0] && tab[0].toLowerCase() === tabname.toLowerCase()) {
            tabsArray[i] = [tab[0], ...newOrder];
        }
    });

    bbkGuide_writeLS("bbkGuideTABS_SD", JSON.stringify(tabsArray));
    bbkGuideTABS_SD = bbkGuide_getLS("bbkGuideTABS_SD");
}
//////////////////// ПЕРЕТАСКИВАНИЕ ЗАПИСЕЙ КОНЕЦ





/////////////////// ПЕРЕТАСКИВАНИЕ ВКЛАДОК
function bbkGuideInitTabsDragDrop() {
    let draggedTab = null;

    $('.bbkGuideTabs').each(function() {
        this.setAttribute('draggable', 'true');
    });

    $(document).on('dragstart', '.bbkGuideTabs', function(e) {
        draggedTab = this;
        $(this).addClass('bbkGuideTabs_dragging');
        $(this).removeClass('bbkGuideTabs_hover');
    });

    $(document).on('dragend', '.bbkGuideTabs', function() {
        $(this).removeClass('bbkGuideTabs_dragging');
        bbkGuideSaveTabsOrder();
    });

    $(document).on('dragstart', '.bbkGuideTabs', function() {
        $('.bbkGuideTabs').removeClass('bbkGuideTabs_hover');
    });

    $('#bbkGuideMainPlace_TabsPlace').on('dragover', function(e) {
        e.preventDefault();

        if (!draggedTab) return;
        const target = e.target.closest('.bbkGuideTabs');
        if (!target || target === draggedTab) return;

        const container = this;
        const draggedIndex = Array.from(container.children).indexOf(draggedTab);
        const targetIndex = Array.from(container.children).indexOf(target);

        if (draggedIndex < targetIndex) {
            $(target).after(draggedTab);
        } else {
            $(target).before(draggedTab);
        }
    });

    $(document).on('dragover dragenter', '.bbkGuideTabs', function(e) {
        e.preventDefault();
        $(this).addClass('bbkGuideTabs_drag-over');
    });

    $(document).on('dragleave drop', '.bbkGuideTabs', function() {
        $(this).removeClass('bbkGuideTabs_drag-over');
    });
}

function bbkGuideSaveTabsOrder() {
    let newOrder = [];
    $('#bbkGuideMainPlace_TabsPlace .bbkGuideTabs').each(function() {
        newOrder.push($(this).text().trim());
    });

    let currentTabs = JSON.parse(bbkGuide_getLS("bbkGuideTABS_SD") || "[]");
    let sortedTabs = [];

    for (let tabName of newOrder) {
        for (let i = 0; i < currentTabs.length; i++) {
            if (currentTabs[i] && currentTabs[i][0] &&
                currentTabs[i][0].toLowerCase() === tabName.toLowerCase()) {
                sortedTabs.push(currentTabs[i]);
                break;
            }
        }
    }

    if (sortedTabs.length < currentTabs.length) {
        for (let tab of currentTabs) {
            if (!sortedTabs.includes(tab)) {
                sortedTabs.push(tab);
            }
        }
    }

    bbkGuide_writeLS("bbkGuideTABS_SD", JSON.stringify(sortedTabs));
    bbkGuideTABS_SD = bbkGuide_getLS("bbkGuideTABS_SD");
}
/////////////////// ПЕРЕТАСКИВАНИЕ ВКЛАДОК КОНЕЦ




//////////////////////// ШАГАТЕЛЬ НАЗАД
function bbkGuideStepBack()
{
    if( !bbkGuideMAINOPEN ){ return }
    if( $("#bbkGuideMainPlace_TabBackButton").length )
    {
        // Если есть такая кнопка, значит можем вернуться назад
        $("#bbkGuideMainPlace_TabBackButton").click()
        currentNoteIndex = -1;
    }
    else
    {
        // А если нет - то зыкрываем окно
        bbkGuideShowMainBlock()
        currentNoteIndex = -1;
    }
}
//////////////////////// ШАГАТЕЛЬ НАЗАД КОНЕЦ






//////////////////////// СТИЛИЗАЦИЯ ПРИ ОТКРЫТИИ
function bbkGuideStylish()
{
    if( bbkGuideGetOneSet( "bbkGuidePARAMreduceTransp" ) == "on" )
    {
        if( bbkGuideGetOneSet("bbkGuidePARAMpikmiTheme") == "off" )
        { $("#bbkGuideMainPlace").css({"background":"rgb(242,242,242)"}) }
        else
        { $("#bbkGuideMainPlace").css({"background":"#f7e8e6"}) }
    }
    else
    {
        if( bbkGuideGetOneSet("bbkGuidePARAMpikmiTheme") == "off" )
        { $("#bbkGuideMainPlace").css({"background":"rgba(255, 255, 255, 0.85)","backdrop-filter":"blur(12px) contrast(1.2) saturate(1.2)"}) }
        else
        { $("#bbkGuideMainPlace").css({"background":"#f7e8e6"}) }
    }

    if( bbkGuideGetOneSet("bbkGuidePARAMpikmiTheme") == "on" )
    {
        $(".bbkGuideTabsDropdown, #bbkGuide_NewTabNameField, #bbkGuide_RenameTabNameField, #bbkGuide_SearchNotesField, #bbkGuide_AddNewPageField, #bbkGuide_EditNoteField").css("background", "rgba(255,255,255,0.5)")
        $('.bbkGuide_TopMenu button, #bbkGuide_SavedSearchesPlace button, .bbkGuideMiniEditorButton').css('background', 'rgba(255,255,255,0.5)');
        $('.bbkGuideTabs').css('background', 'rgba(255,255,255,0.5)');
        $('.bbkGuide_TopMenu button, #bbkGuide_SavedSearchesPlace button, .bbkGuideMiniEditorButton').off('mouseenter mouseleave').hover( function() { $(this).css({ 'background': '#d9bebb', 'color': 'white' }); }, function() { $(this).css({ 'background': 'rgba(255,255,255,0.5)', 'color': '' }); } );
        $('.bbkGuideTabs').off('mouseenter mouseleave').hover( function() { $(this).css({ 'color': 'white', 'background': '#d9bebb' }); }, function() { $(this).css({ 'color': '', 'background': 'rgba(255,255,255,0.5)' }); } );
    }

    if( bbkGuideGetOneSet( "bbkGuidePARAMinvers" ) == "on" )
    { $("#bbkGuideMainPlace").css({"filter":"invert(0.97)"}) } else { $("#bbkGuideMainPlace").css({"filter":"invert(0)"}) }

    let WH = $(window).height()
    $("#bbkGuideMainPlace_TabsPlace").css("height", WH - 140 + "px")
    $("#bbkGuideMainPlace_PlaceForNotes, #bbkGuide_SettingsPlace, #bbkGuide_HelpPlace").css("height", WH - 160 + "px")
    $("#bbkGuide_SearchedNotesPlace").css("height", WH - 220 + "px")

}



//// Инициализация после загрузки кэша
(async () => {
    // 1. Загружаем всё из chrome.storage в кэш
    await bbkGuidePreloadCache();

    // 2. Инициализируем настройки
    bbkGuideSettings = bbkGuide_getLS("bbkGuideSettings_SD");
    if( bbkGuideSettings == "" || JSON.parse( bbkGuideSettings ).length !== bbkGuideDefaultSettings.length )
    {
        bbkGuide_writeLS("bbkGuideSettings_SD", JSON.stringify(bbkGuideDefaultSettings));
    }
    bbkGuideSettings = JSON.parse( bbkGuide_getLS("bbkGuideSettings_SD") );

    // 3. Сохранённые поиски
    bbkGuideSavedSearches = bbkGuide_getLS("bbkGuideSavedSearches_SD");

    // 4. Вкладки
    bbkGuideTABS_SD = bbkGuide_getLS( "bbkGuideTABS_SD" );
    if( bbkGuideTABS_SD == "" ) {
        bbkGuide_writeLS( "bbkGuideTABS_SD", JSON.stringify(bbkGuideDeafualtTabs) );
        bbkGuideTABS_SD = bbkGuide_getLS( "bbkGuideTABS_SD" );
    }

    // 5. Клики
    bbkGuideCLICKSCOUNT = bbkGuide_getLS("bbkGuideCLICKSCOUNT_SD");
    if( bbkGuideCLICKSCOUNT == "" ){ bbkGuideCLICKSCOUNT = 0; bbkGuide_writeLS("bbkGuideCLICKSCOUNT_SD", bbkGuideCLICKSCOUNT) }

    // 6. Блок поздравлений
    bbkGuideHBBLOCK = bbkGuide_getLS("bbkGuideHBBLOCK_SD");

    // 7. Автозамены
    bbkGuideRefreshAC();

    // Показываем подсказку только при первом запуске
    await bbkGuideShowHintIfFirstTime();

    // 8. Первая отрисовка
    bbkGuideShowLayer( "main" );
    bbkGuideStylish();
})();