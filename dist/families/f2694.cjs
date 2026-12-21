const {createElement}=require("react");
const {LinearFilesFilePlus}=require("../icons/LinearFilesFilePlus.cjs");
const styles={linear:LinearFilesFilePlus};
function FilePlus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FilePlus=FilePlus;
