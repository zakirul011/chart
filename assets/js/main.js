const barGraph = document.querySelector('#bar-graph');
const pieGraph = document.querySelector('#pie-graph');

var apexPie = new ApexCharts(pieGraph, {
	chart: {
		type: 'donut',	  
		background: '#001A26',
		foreColor: '#fff',
		height: '500px',
		weight: '500px',
	},
	colors: ['#0A2EF4', '#6C84FD','#4BC7C7', '#FA8140'],
	dataLabels: {
		enabled: false,
	},
	stroke: {
		colors: "#001A26",
	},
	labels: ['USDT', 'AAVE', 'DAI', 'ARB'],

	series: [44, 55, 41, 17],

});

apexPie.render();




var apexBar = new ApexCharts(barGraph, {
chart: {
	type: 'bar',	  
	background: '#001A26',
	stacked: true,     
	foreColor: '#fff',
	height: '500px',
	weight: '500px',
	toolbar: {
	show: false,
	},
},
colors: ['#EE7D2F', '#0A2EF2'],
plotOptions: {
	bar: {
		borderRadius: 5,
	}
},
dataLabels: {
	enabled: false,
},
title: {
	text: "Bar chart of the different rewards"
},
series: [
	{
		name: 'Percentage',
		data: [
			{x: 'Mon', y: 10},
			{x: 'Tue', y: 15},
			{x: 'Wed', y: 12},
			{x: 'Thu', y: 10},
			{x: 'Fri', y: 12},
			{x: 'Sat', y: 16},
			{x: 'Sun', y: 18},
			{x: 'Mon', y: 20},
			{x: 'Tue', y: 30},
			{x: 'Wed', y: 35},
		]
	},
	{
		name: 'Percentage',
		data: [
			{x: '', y: 20},
			{x: '', y: 15},
			{x: '', y: 10},
			{x: '', y: 10},
			{x: '', y: 12},
			{x: '', y: 12},
			{x: '', y: 13},
			{x: '', y: 14},
			{x: '', y: 20},
			{x: '', y: 25},
		]
	},
],
grid: {
	borderColor: 'rgba(255,255,255,.2)',

},
xaxis:{   
	axisTicks: {
		show: false,
	},
},
yaxis:{
	tickAmount: 6
}
});

apexBar.render();