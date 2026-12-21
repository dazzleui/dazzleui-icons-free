const {createElement}=require("react");
const {LinearFilesFileCheckAlt}=require("../icons/LinearFilesFileCheckAlt.cjs");
const styles={linear:LinearFilesFileCheckAlt};
function FileCheckAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileCheckAlt=FileCheckAlt;
