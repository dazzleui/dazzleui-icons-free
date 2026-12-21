const {createElement}=require("react");
const {LinearAutomotiveTrain}=require("../icons/LinearAutomotiveTrain.cjs");
const styles={linear:LinearAutomotiveTrain};
function Train({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Train=Train;
