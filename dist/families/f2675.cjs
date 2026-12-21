const {createElement}=require("react");
const {LinearFilesFileExclamationAlt}=require("../icons/LinearFilesFileExclamationAlt.cjs");
const styles={linear:LinearFilesFileExclamationAlt};
function FileExclamationAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileExclamationAlt=FileExclamationAlt;
