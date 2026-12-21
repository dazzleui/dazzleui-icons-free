const {createElement}=require("react");
const {LinearFilesFileLink}=require("../icons/LinearFilesFileLink.cjs");
const styles={linear:LinearFilesFileLink};
function FileLink({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileLink=FileLink;
