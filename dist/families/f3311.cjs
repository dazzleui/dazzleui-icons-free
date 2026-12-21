const {createElement}=require("react");
const {LinearTextFormattingSpellCheck}=require("../icons/LinearTextFormattingSpellCheck.cjs");
const styles={linear:LinearTextFormattingSpellCheck};
function SpellCheck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SpellCheck=SpellCheck;
