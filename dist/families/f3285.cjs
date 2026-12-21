const {createElement}=require("react");
const {LinearTextFormattingLetterEnglishA}=require("../icons/LinearTextFormattingLetterEnglishA.cjs");
const styles={linear:LinearTextFormattingLetterEnglishA};
function LetterEnglishA({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LetterEnglishA=LetterEnglishA;
