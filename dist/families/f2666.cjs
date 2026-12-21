const {createElement}=require("react");
const {LinearFilesFileCheckAlt1}=require("../icons/LinearFilesFileCheckAlt1.cjs");
const styles={linear:LinearFilesFileCheckAlt1};
function FileCheckAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileCheckAlt1=FileCheckAlt1;
