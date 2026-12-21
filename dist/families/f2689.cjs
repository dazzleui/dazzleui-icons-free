const {createElement}=require("react");
const {LinearFilesFilePencilAlt1}=require("../icons/LinearFilesFilePencilAlt1.cjs");
const styles={linear:LinearFilesFilePencilAlt1};
function FilePencilAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FilePencilAlt1=FilePencilAlt1;
