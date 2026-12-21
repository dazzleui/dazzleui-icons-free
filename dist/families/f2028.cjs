const {createElement}=require("react");
const {LinearBusinessPaperclipSlash}=require("../icons/LinearBusinessPaperclipSlash.cjs");
const styles={linear:LinearBusinessPaperclipSlash};
function PaperclipSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PaperclipSlash=PaperclipSlash;
