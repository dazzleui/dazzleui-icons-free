const {createElement}=require("react");
const {LinearBusinessNoteSticky}=require("../icons/LinearBusinessNoteSticky.cjs");
const styles={linear:LinearBusinessNoteSticky};
function NoteSticky({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.NoteSticky=NoteSticky;
