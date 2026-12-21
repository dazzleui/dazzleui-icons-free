const {createElement}=require("react");
const {LinearBusinessPaperclipAlt}=require("../icons/LinearBusinessPaperclipAlt.cjs");
const styles={linear:LinearBusinessPaperclipAlt};
function PaperclipAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PaperclipAlt=PaperclipAlt;
