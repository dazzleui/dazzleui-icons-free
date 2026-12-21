const {createElement}=require("react");
const {LinearBusinessPaperclip}=require("../icons/LinearBusinessPaperclip.cjs");
const styles={linear:LinearBusinessPaperclip};
function Paperclip({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Paperclip=Paperclip;
