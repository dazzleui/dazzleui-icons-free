const {createElement}=require("react");
const {LinearEditingCube}=require("../icons/LinearEditingCube.cjs");
const styles={linear:LinearEditingCube};
function Cube({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Cube=Cube;
