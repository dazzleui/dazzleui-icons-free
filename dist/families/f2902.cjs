const {createElement}=require("react");
const {LinearMapsCircleLocationArrow}=require("../icons/LinearMapsCircleLocationArrow.cjs");
const styles={linear:LinearMapsCircleLocationArrow};
function CircleLocationArrow({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CircleLocationArrow=CircleLocationArrow;
