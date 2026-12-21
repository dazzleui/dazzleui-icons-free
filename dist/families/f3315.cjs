const {createElement}=require("react");
const {LinearTextFormattingStrikethrough}=require("../icons/LinearTextFormattingStrikethrough.cjs");
const styles={linear:LinearTextFormattingStrikethrough};
function Strikethrough({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Strikethrough=Strikethrough;
