const {createElement}=require("react");
const {LinearFilesFileSearchAlt}=require("../icons/LinearFilesFileSearchAlt.cjs");
const styles={linear:LinearFilesFileSearchAlt};
function FileSearchAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileSearchAlt=FileSearchAlt;
