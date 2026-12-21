const {createElement}=require("react");
const {LinearTextFormattingLetterJapaneseA}=require("../icons/LinearTextFormattingLetterJapaneseA.cjs");
const styles={linear:LinearTextFormattingLetterJapaneseA};
function LetterJapaneseA({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LetterJapaneseA=LetterJapaneseA;
