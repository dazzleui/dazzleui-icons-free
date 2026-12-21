const {createElement}=require("react");
const {LinearArrowsMove}=require("../icons/LinearArrowsMove.cjs");
const styles={linear:LinearArrowsMove};
function Move({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Move=Move;
