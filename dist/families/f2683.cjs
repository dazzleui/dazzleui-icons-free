const {createElement}=require("react");
const {LinearFilesFileInfoAlt}=require("../icons/LinearFilesFileInfoAlt.cjs");
const styles={linear:LinearFilesFileInfoAlt};
function FileInfoAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileInfoAlt=FileInfoAlt;
