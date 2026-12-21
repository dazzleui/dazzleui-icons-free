const {createElement}=require("react");
const {LinearFilesFileDollarAlt}=require("../icons/LinearFilesFileDollarAlt.cjs");
const styles={linear:LinearFilesFileDollarAlt};
function FileDollarAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileDollarAlt=FileDollarAlt;
