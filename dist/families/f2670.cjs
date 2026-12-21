const {createElement}=require("react");
const {LinearFilesFileCopy}=require("../icons/LinearFilesFileCopy.cjs");
const styles={linear:LinearFilesFileCopy};
function FileCopy({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileCopy=FileCopy;
