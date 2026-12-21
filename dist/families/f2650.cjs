const {createElement}=require("react");
const {LinearFilesFileAlt}=require("../icons/LinearFilesFileAlt.cjs");
const styles={linear:LinearFilesFileAlt};
function FileAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileAlt=FileAlt;
