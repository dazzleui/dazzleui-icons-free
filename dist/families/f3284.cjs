const {createElement}=require("react");
const {LinearTextFormattingLetterChineseA}=require("../icons/LinearTextFormattingLetterChineseA.cjs");
const styles={linear:LinearTextFormattingLetterChineseA};
function LetterChineseA({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LetterChineseA=LetterChineseA;
