const {createElement}=require("react");
const {LinearAutomotiveEngine}=require("../icons/LinearAutomotiveEngine.cjs");
const styles={linear:LinearAutomotiveEngine};
function Engine({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Engine=Engine;
