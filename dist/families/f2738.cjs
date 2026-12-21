const {createElement}=require("react");
const {LinearFilmVideoAirplay}=require("../icons/LinearFilmVideoAirplay.cjs");
const styles={linear:LinearFilmVideoAirplay};
function Airplay({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Airplay=Airplay;
