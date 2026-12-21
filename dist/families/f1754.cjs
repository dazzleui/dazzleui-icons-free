const {createElement}=require("react");
const {LinearArrowsArrowDownAZ}=require("../icons/LinearArrowsArrowDownAZ.cjs");
const styles={linear:LinearArrowsArrowDownAZ};
function ArrowDownAZ({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowDownAZ=ArrowDownAZ;
