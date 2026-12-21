const {createElement}=require("react");
const {LinearFilesFiles}=require("../icons/LinearFilesFiles.cjs");
const styles={linear:LinearFilesFiles};
function Files({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Files=Files;
