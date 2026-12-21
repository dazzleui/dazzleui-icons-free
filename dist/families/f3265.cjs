const {createElement}=require("react");
const {LinearTextFormattingEnglishToChinese}=require("../icons/LinearTextFormattingEnglishToChinese.cjs");
const styles={linear:LinearTextFormattingEnglishToChinese};
function EnglishToChinese({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.EnglishToChinese=EnglishToChinese;
