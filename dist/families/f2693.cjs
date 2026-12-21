const {createElement}=require("react");
const {LinearFilesFilePlusAlt}=require("../icons/LinearFilesFilePlusAlt.cjs");
const styles={linear:LinearFilesFilePlusAlt};
function FilePlusAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FilePlusAlt=FilePlusAlt;
