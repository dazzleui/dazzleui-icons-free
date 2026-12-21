const {createElement}=require("react");
const {LinearFilesClone}=require("../icons/LinearFilesClone.cjs");
const styles={linear:LinearFilesClone};
function Clone({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Clone=Clone;
