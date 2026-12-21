const {createElement}=require("react");
const {LinearFilesFileExclamationAlt1}=require("../icons/LinearFilesFileExclamationAlt1.cjs");
const styles={linear:LinearFilesFileExclamationAlt1};
function FileExclamationAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileExclamationAlt1=FileExclamationAlt1;
