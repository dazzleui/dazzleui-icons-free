const {createElement}=require("react");
const {LinearBusinessSquareUserChart}=require("../icons/LinearBusinessSquareUserChart.cjs");
const styles={linear:LinearBusinessSquareUserChart};
function SquareUserChart({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SquareUserChart=SquareUserChart;
