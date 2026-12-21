const {createElement}=require("react");
const {LinearFilesFileXmark}=require("../icons/LinearFilesFileXmark.cjs");
const styles={linear:LinearFilesFileXmark};
function FileXmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileXmark=FileXmark;
