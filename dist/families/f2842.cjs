const {createElement}=require("react");
const {LinearHalloweenSparkles}=require("../icons/LinearHalloweenSparkles.cjs");
const styles={linear:LinearHalloweenSparkles};
function Sparkles({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Sparkles=Sparkles;
