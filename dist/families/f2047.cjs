const {createElement}=require("react");
const {LinearBusinessSquareDollarChart}=require("../icons/LinearBusinessSquareDollarChart.cjs");
const styles={linear:LinearBusinessSquareDollarChart};
function SquareDollarChart({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SquareDollarChart=SquareDollarChart;
