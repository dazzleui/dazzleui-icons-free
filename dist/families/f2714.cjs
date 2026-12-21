const {createElement}=require("react");
const {LinearFilesFilesAlt2}=require("../icons/LinearFilesFilesAlt2.cjs");
const styles={linear:LinearFilesFilesAlt2};
function FilesAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FilesAlt2=FilesAlt2;
