const {createElement}=require("react");
const {LinearArrowsArrowUpAZ}=require("../icons/LinearArrowsArrowUpAZ.cjs");
const styles={linear:LinearArrowsArrowUpAZ};
function ArrowUpAZ({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowUpAZ=ArrowUpAZ;
