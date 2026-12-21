const {createElement}=require("react");
const {LinearFilesFilesAlt}=require("../icons/LinearFilesFilesAlt.cjs");
const styles={linear:LinearFilesFilesAlt};
function FilesAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FilesAlt=FilesAlt;
