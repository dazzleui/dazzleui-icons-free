const {createElement}=require("react");
const {LinearHalloweenGhost}=require("../icons/LinearHalloweenGhost.cjs");
const styles={linear:LinearHalloweenGhost};
function Ghost({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Ghost=Ghost;
