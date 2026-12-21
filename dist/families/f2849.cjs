const {createElement}=require("react");
const {LinearHalloweenWandSparkles}=require("../icons/LinearHalloweenWandSparkles.cjs");
const styles={linear:LinearHalloweenWandSparkles};
function WandSparkles({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.WandSparkles=WandSparkles;
