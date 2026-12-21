const {createElement}=require("react");
const {LinearFilesFileRedoAlt}=require("../icons/LinearFilesFileRedoAlt.cjs");
const styles={linear:LinearFilesFileRedoAlt};
function FileRedoAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileRedoAlt=FileRedoAlt;
