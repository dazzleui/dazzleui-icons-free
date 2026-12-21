const {createElement}=require("react");
const {LinearEditingLassoSparkles}=require("../icons/LinearEditingLassoSparkles.cjs");
const styles={linear:LinearEditingLassoSparkles};
function LassoSparkles({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LassoSparkles=LassoSparkles;
