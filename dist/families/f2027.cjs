const {createElement}=require("react");
const {LinearBusinessPaperclipSlashAlt}=require("../icons/LinearBusinessPaperclipSlashAlt.cjs");
const styles={linear:LinearBusinessPaperclipSlashAlt};
function PaperclipSlashAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PaperclipSlashAlt=PaperclipSlashAlt;
