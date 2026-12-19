/** the target language for translation */
const LANGUAGE = PropertiesService.getScriptProperties().getProperty('LANGUAGE');

/** file name for [your language].Dictionary */
const FILE_NAME_DICTIONARY = `${LANGUAGE}.Dictionary`;
/** file name for [your language].Guides */
const FILE_NAME_GUIDES = `${LANGUAGE}.Guides`;

/** message strings for web screens */ 
const DisplayTexts = (LANGUAGE == 'ja') ? DisplayTexts_ja : DisplayTexts_en;

const DICTIONARY_COLUMNS_PROPERTY = PropertiesService.getScriptProperties().getProperty('DICTIONARY_COLUMNS');
if (!DICTIONARY_COLUMNS_PROPERTY) {
  throw Error('Script Property "DICTIONARY_COLUMNS" is not defined.');
}
const DICTIONARY_COLUMNS = DICTIONARY_COLUMNS_PROPERTY.split(',');
if (DICTIONARY_COLUMNS.length != 5) {
  throw Error(`The length of the list in "DICTIONARY_COLUMNS" is wrong: ${DICTIONARY_COLUMNS_PROPERTY}`);
}

const GUIDES_COLUMNS_PROPERTY = PropertiesService.getScriptProperties().getProperty('GUIDES_COLUMNS');
if (!GUIDES_COLUMNS_PROPERTY) {
  throw Error('Script Property "GUIDES_COLUMNS" is not defined.');
}
const GUIDES_COLUMNS = GUIDES_COLUMNS_PROPERTY.split(',');
if (GUIDES_COLUMNS.length != 3) {
  throw Error(`The length of the list in "GUIDES_COLUMNS" is wrong: ${GUIDES_COLUMNS_PROPERTY}`);
}

/** The position of columns in your sheet (starts with 0) */
const SheetColumnIndexes =  {
  dictionary: {
    LINE_NUMBER: DICTIONARY_COLUMNS[0],
    CONCEPT: DICTIONARY_COLUMNS[1],
    ORIGINAL: DICTIONARY_COLUMNS[2],
    TRANSLATION: DICTIONARY_COLUMNS[3],
    MEMO: DICTIONARY_COLUMNS[4]
  },
  guides: {
    ORIGINAL: GUIDES_COLUMNS[0],
    TRANSLATION: GUIDES_COLUMNS[1],
    MEMO: GUIDES_COLUMNS[2]
  },
};

/**
 * The position of columns in game files (starts with 0)
 * DO NOT EDIT if not necessary!
 */
const CsvColumnIndexes = {
  dictionary: {
    CONCEPT: 0,
    ORIGINAL: 1,
    TRANSLATION: 2
  },
  guides: {
    ORIGINAL: 0,
    TRANSLATION: 1
  }
}
