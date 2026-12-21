const {createElement}=require("react");
const {LinearEditingWandMagicSparkles}=require("../icons/LinearEditingWandMagicSparkles.cjs");
const styles={linear:LinearEditingWandMagicSparkles};
function WandMagicSparkles({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.WandMagicSparkles=WandMagicSparkles;
