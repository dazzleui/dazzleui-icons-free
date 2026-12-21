const {createElement}=require("react");
const {LinearTextFormattingItalic}=require("../icons/LinearTextFormattingItalic.cjs");
const styles={linear:LinearTextFormattingItalic};
function Italic({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Italic=Italic;
