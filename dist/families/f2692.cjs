const {createElement}=require("react");
const {LinearFilesFilePlusAlt1}=require("../icons/LinearFilesFilePlusAlt1.cjs");
const styles={linear:LinearFilesFilePlusAlt1};
function FilePlusAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FilePlusAlt1=FilePlusAlt1;
