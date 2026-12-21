const {createElement}=require("react");
const {LinearFilesFilesAlt1}=require("../icons/LinearFilesFilesAlt1.cjs");
const styles={linear:LinearFilesFilesAlt1};
function FilesAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FilesAlt1=FilesAlt1;
