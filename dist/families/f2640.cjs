const {createElement}=require("react");
const {LinearFilesClipboardListAlt}=require("../icons/LinearFilesClipboardListAlt.cjs");
const styles={linear:LinearFilesClipboardListAlt};
function ClipboardListAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ClipboardListAlt=ClipboardListAlt;
