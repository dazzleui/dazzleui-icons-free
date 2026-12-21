const {createElement}=require("react");
const {LinearFilesFileXmarkAlt}=require("../icons/LinearFilesFileXmarkAlt.cjs");
const styles={linear:LinearFilesFileXmarkAlt};
function FileXmarkAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileXmarkAlt=FileXmarkAlt;
