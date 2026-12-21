const {createElement}=require("react");
const {LinearFilesFileInfoAlt1}=require("../icons/LinearFilesFileInfoAlt1.cjs");
const styles={linear:LinearFilesFileInfoAlt1};
function FileInfoAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileInfoAlt1=FileInfoAlt1;
