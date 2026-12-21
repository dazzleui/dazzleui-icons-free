const {createElement}=require("react");
const {LinearHalloweenGhostSmile}=require("../icons/LinearHalloweenGhostSmile.cjs");
const styles={linear:LinearHalloweenGhostSmile};
function GhostSmile({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.GhostSmile=GhostSmile;
