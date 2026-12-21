const {createElement}=require("react");
const {LinearFilesFileRedoAlt1}=require("../icons/LinearFilesFileRedoAlt1.cjs");
const styles={linear:LinearFilesFileRedoAlt1};
function FileRedoAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileRedoAlt1=FileRedoAlt1;
